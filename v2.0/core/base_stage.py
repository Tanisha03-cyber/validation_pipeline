from abc import ABC, abstractmethod
from typing import Any

import uuid
from datetime import datetime, timezone

from core.event_bus import EventBus, Event

from database import SessionLocal
from models import Event as DBEvent

from core.event_bus import EventBus, Event

class BaseStage(ABC):
    """
    Any validation stage inherits from this.
    Partha defines the interface:
        - name       : display label
        - critical   : if True, failure aborts the pipeline
        - execute()  : subclass implements domain logic

    Partha does NOT dictate which events get published —
    that's entirely up to the subclass.
    """

    def __init__(self, name: str, critical: bool = False):
        self.name     = name
        self.critical = critical
        self._bus     = EventBus()   # always the singleton

    @abstractmethod
    def execute(self, context: dict) -> bool:
        """
        Run the stage against the given context dict.
        Returns True (passed) or False (failed).
        Subclass is responsible for publishing events.
        """
        ...

    def _publish(self, event_type: Any, payload: dict,
                 severity: str = "INFO") -> Event:
        """
        Publish a stage event with standard metadata.

        Domain stages can still choose any event name and payload shape.
        The core only adds the stage name so generic dashboards and audit
        consumers can display unknown future stages cleanly.
        """
        event_payload = {
            "stage": self.name,
            **payload,
        }
        
        # Existing Event Browser event
        event = self._bus.publish(
            event_type,event_payload,severity
            )
        
        # Store the same event in database 
        self._store_event(
            event_type=str(event_type),payload=event_payload,severity=severity
            )
        
        return event
    
    def _store_event(self,event_type: str,payload: dict,severity: str):
        db = SessionLocal()
        
        try:
            invoice_id = payload.get("invoice_id")
            message = payload.get(
                "message",
                event_type.replace("_", " ").title
                )
            
            status_map = {
                "INFO": "success","WARNING": "failed","ERROR": "failed","CRITICAL": "failed"
                }
            
            db_event = DBEvent(
                id=str(uuid.uuid4()),invoice_id=invoice_id,stage=self.name,event_type=event_type,
                status=status_map.get
                (severity,"success"
                 ),
                 message=message,
                 payload=payload,
                 created_at=datetime.now(timezone.utc),
                 updated_at=datetime.now(timezone.utc)
            )      
            db.add(db_event)
            db.commit()
            
        finally:
            db.close()

    def stage_started(self, invoice):
        self._publish(
            "stage_started",
            {
                "invoice_id": invoice["invoice_number"],
                "message": f"{self.name} started."
            }
        )

    def stage_completed(self,invoice,message):
        self._publish(
            "stage_completed",
            {
                "invoice_id": invoice["invoice_number"],
                "message": message
            }
        )

    def stage_failed(self,invoice,message):
        self._publish(
            "validation_error",
            {
                "invoice_id": invoice["invoice_number"],
                "message": message
            },
            severity="ERROR"
        )
