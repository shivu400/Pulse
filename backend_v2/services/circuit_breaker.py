import time
import logging

logger = logging.getLogger(__name__)

class CircuitBreaker:
    def __init__(self, failure_threshold=3, cooldown_seconds=300):
        self.failure_threshold = failure_threshold
        self.cooldown_seconds = cooldown_seconds

    def evaluate(self, monitor) -> bool:
        """
        Evaluates whether a monitor should be pinged or if the circuit is OPEN.
        """
        if monitor.circuit_state == "OPEN":
            time_since_failure = time.time() - monitor.last_failure_timestamp
            if time_since_failure > self.cooldown_seconds:
                logger.info(f"Circuit HALF-OPEN for monitor {monitor.id}. Attempting recovery ping.")
                monitor.circuit_state = "HALF_OPEN"
                return True
            return False # Circuit remains open, prevent cascading network failures
        return True

    def record_failure(self, monitor):
        monitor.failure_count += 1
        if monitor.failure_count >= self.failure_threshold:
            monitor.circuit_state = "OPEN"
            monitor.last_failure_timestamp = time.time()
            logger.error(f"CIRCUIT OPENED for monitor {monitor.id} after {self.failure_threshold} failures.")

    def record_success(self, monitor):
        if monitor.circuit_state in ["OPEN", "HALF_OPEN"]:
            logger.info(f"Circuit CLOSED for monitor {monitor.id}. Service recovered.")
        monitor.circuit_state = "CLOSED"
        monitor.failure_count = 0
