import { useState } from "react";
import { modifyBooking } from "./api";

export default function ModifyBookingForm() {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    try {
      const result = await modifyBooking("TheHungryUnicorn", "JUIJOLK", formData);
      setStatus(result.message);
    } catch (err) {
      setStatus("Error: " + err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-2">
      <input name="VisitTime" type="time" className="border p-2" />
      <button type="submit" className="bg-yellow-400 p-2">Modify</button>
      {status && <p>{status}</p>}
    </form>
  );
}
