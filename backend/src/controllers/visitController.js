import VisitRequest from "../models/VisitRequest.js";

export const markVisitSeen = async (req, res) => {
  try {
    const { visitId } = req.params;
    const updated = await VisitRequest.findByIdAndUpdate(visitId, { seen: true }, { new: true });
    if (!updated) return res.status(404).json({ message: 'Visit request not found' });
    res.json({ message: 'Marked as seen', visit: updated });
  } catch (err) {
    res.status(500).json({ message: 'Error marking visit seen', error: err.message });
  }
};
