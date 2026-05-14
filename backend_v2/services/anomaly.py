import numpy as np
import logging

logger = logging.getLogger(__name__)

class AnomalyDetectionEngine:
    def __init__(self, threshold_z=3.0):
        """
        Z-Score based Anomaly Detection.
        If a latency spikes more than 3 standard deviations above the rolling average,
        it triggers an anomaly incident without failing the actual status check.
        """
        self.threshold_z = threshold_z

    def detect_latency_spike(self, current_latency: float, historical_latencies: list[float]) -> bool:
        if len(historical_latencies) < 10:
            return False # Need more baseline data
        
        mean = np.mean(historical_latencies)
        std_dev = np.std(historical_latencies)
        
        if std_dev == 0:
            return False
            
        z_score = (current_latency - mean) / std_dev
        
        if z_score > self.threshold_z:
            logger.warning(f"ANOMALY DETECTED: Latency {current_latency}ms (Z-Score: {z_score:.2f})")
            return True
            
        return False
