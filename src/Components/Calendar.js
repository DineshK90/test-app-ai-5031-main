import React, { useState } from "react";

function Calendar() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [weekday, setWeekday] = useState("");
  const [daysRemaining, setDaysRemaining] = useState(null);
  const [daysBetween, setDaysBetween] = useState(null);

  const msPerDay = 24 * 60 * 60 * 1000;

  const computeDaysBetween = (startVal, endVal) => {
    if (startVal && endVal) {
      const start = new Date(startVal + "T00:00:00");
      const end = new Date(endVal + "T00:00:00");
      const diffDays = Math.round(Math.abs(end - start) / msPerDay);
      setDaysBetween(diffDays);
    } else {
      setDaysBetween(null);
    }
  };

  const handleStartChange = (e) => {
    const val = e.target.value;
    setStartDate(val);
    if (val) {
      const d = new Date(val + "T00:00:00");
      const dayName = d.toLocaleDateString(undefined, { weekday: "long" });
      setWeekday(dayName);
      const endOfYear = new Date(d.getFullYear(), 11, 31);
      const diffDays = Math.round((endOfYear - d) / msPerDay);
      setDaysRemaining(diffDays >= 0 ? diffDays : 0);
    } else {
      setWeekday("");
      setDaysRemaining(null);
    }
    computeDaysBetween(val, endDate);
  };

  const handleEndChange = (e) => {
    const val = e.target.value;
    setEndDate(val);
    computeDaysBetween(startDate, val);
  };

  return (
    <div className="container my-4">
      <div className="card">
        <div className="card-body">
          <h3 className="card-title">Interactive Calendar</h3>
          <p className="card-text">Choose dates to see weekday details and days between.</p>

          <label className="form-label" htmlFor="start-date">Start date</label>
          <input
            id="start-date"
            type="date"
            className="form-control mb-3"
            value={startDate}
            onChange={handleStartChange}
          />

          <label className="form-label" htmlFor="end-date">End date</label>
          <input
            id="end-date"
            type="date"
            className="form-control mb-3"
            value={endDate}
            onChange={handleEndChange}
          />

          {startDate ? (
            <div className="alert alert-info" role="alert">
              <strong>{weekday}</strong>
              <div className="small text-muted">{new Date(startDate + "T00:00:00").toLocaleDateString()}</div>
              <div className="mt-2">{daysRemaining !== null && (
                <div className="small text-muted">Days until end of year: <strong>{daysRemaining}</strong></div>
              )}</div>
            </div>
          ) : (
            <div className="text-muted mb-2">Select a start date to see weekday info.</div>
          )}

          {daysBetween !== null ? (
            <div className="alert alert-secondary" role="alert">
              <div className="fw-bold">Days between: {daysBetween}</div>
              <div className="small text-muted">
                {new Date(startDate + "T00:00:00").toLocaleDateString()} to {new Date(endDate + "T00:00:00").toLocaleDateString()}
              </div>
            </div>
          ) : (
            <div className="text-muted">Pick both dates to see the day difference.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Calendar;
