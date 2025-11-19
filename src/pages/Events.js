import React, { useMemo, useState } from 'react';
import { festivals } from '../data/festivals';

const getMonthMatrix = (year, month) => {
  const first = new Date(year, month, 1);
  const startDay = first.getDay(); // 0-6 Sun-Sat
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const matrix = [];
  let week = new Array(7).fill(null);
  let dayNum = 1;

  // Fill initial week
  for (let i = startDay; i < 7; i++) {
    week[i] = dayNum++;
  }
  matrix.push(week);

  while (dayNum <= daysInMonth) {
    const w = new Array(7).fill(null);
    for (let i = 0; i < 7 && dayNum <= daysInMonth; i++) {
      w[i] = dayNum++;
    }
    matrix.push(w);
  }

  return matrix;
};

const Events = () => {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(null);

  const monthMatrix = useMemo(() => getMonthMatrix(year, month), [year, month]);

  // Map festivals by date string yyyy-mm-dd
  const festivalMap = useMemo(() => {
    const m = {};
    festivals.forEach(f => {
      try {
        const d = new Date(f.date);
        if (isNaN(d)) return;
        const key = d.toISOString().slice(0,10);
        if (!m[key]) m[key] = [];
        m[key].push(f);
      } catch (e) {}
    });
    return m;
  }, []);

  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
    setSelectedDay(null);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
    setSelectedDay(null);
  };

  const selectDate = (d) => {
    if (!d) return;
    const key = new Date(year, month, d).toISOString().slice(0,10);
    setSelectedDay(key);
  };

  return (
    <div className="section">
      <div className="mb-4">
        <h1 className="fade-up">Event Calendar</h1>
        <p className="lead fade-up">View upcoming festivals and add them to your plans.</p>
      </div>

      <div className="decorative-border" style={{ padding: 12 }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <button className="btn btn-sm btn-outline-temple me-2" onClick={prevMonth}>&larr;</button>
            <button className="btn btn-sm btn-outline-temple" onClick={nextMonth}>&rarr;</button>
          </div>
          <div><strong style={{ fontSize: '1.05rem' }}>{monthNames[month]} {year}</strong></div>
          <div />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
          {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
            <div key={d} style={{ padding: 8, fontWeight: 700, textAlign: 'center' }}>{d}</div>
          ))}

          {monthMatrix.map((week, wi) => week.map((day, di) => {
            const key = day ? new Date(year, month, day).toISOString().slice(0,10) : null;
            const has = key && festivalMap[key];
            return (
              <div key={`${wi}-${di}`} onClick={() => selectDate(day)} style={{ minHeight: 80, padding: 8, borderRadius: 8, background: day ? 'transparent' : 'rgba(0,0,0,0.02)', cursor: day ? 'pointer' : 'default', border: selectedDay === key ? '2px solid var(--accent-color)' : '1px solid rgba(0,0,0,0.04)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div style={{ fontSize: 14 }}>{day || ''}</div>
                  {has && <div style={{ background: 'var(--secondary-color)', color: 'var(--primary-color)', padding: '2px 6px', borderRadius: 6, fontSize: 12 }}>{festivalMap[key].length} 🎉</div>}
                </div>
                <div style={{ marginTop: 6 }}>
                  {has && festivalMap[key].slice(0,2).map((f, idx) => (
                    <div key={idx} style={{ fontSize: 12, color: 'var(--muted)' }}>{f.name}</div>
                  ))}
                </div>
              </div>
            );
          }))}
        </div>

        <div className="mt-4">
          {selectedDay ? (
            <div>
              <h5>Events on {new Date(selectedDay).toLocaleDateString()}</h5>
              {festivalMap[selectedDay] ? festivalMap[selectedDay].map((f, i) => (
                <div key={i} className="p-3" style={{ borderBottom: '1px dashed rgba(0,0,0,0.06)', display: 'flex', gap: 12 }}>
                  <div style={{ width: 140, flexShrink: 0 }}>
                    {f.image && <img src={f.image} alt={f.name} style={{ width: '100%', height: 88, objectFit: 'cover', borderRadius: 6 }} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong>{f.name}</strong>
                      <span className="text-muted">{f.location}</span>
                    </div>
                    <p className="text-muted" style={{ marginTop: 6 }}>{f.description || ''}</p>
                    <div>
                      <button className="btn btn-sm btn-primary" onClick={() => {
                        const dt = new Date(f.date);
                        const formatDate = (d) => d.toISOString().slice(0,10).replace(/-/g,'');
                        const start = formatDate(dt);
                        const uid = `event-${f.id}-${start}@monastery360`;
                        const title = f.name.replace(/,/g,'');
                        const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Monastery360//EN\nBEGIN:VEVENT\nUID:${uid}\nDTSTAMP:${formatDate(new Date())}T000000Z\nDTSTART;VALUE=DATE:${start}\nDTEND;VALUE=DATE:${start}\nSUMMARY:${title}\nDESCRIPTION:${(f.description||'').replace(/\n/g,' ')}\nLOCATION:${f.location}\nEND:VEVENT\nEND:VCALENDAR`;
                        const blob = new Blob([ics], { type: 'text/calendar' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `${title}.ics`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                        URL.revokeObjectURL(url);
                      }}>Add to calendar</button>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-muted">No events on this date.</div>
              )}
            </div>
          ) : (
            <div className="text-muted">Select a date to see events.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Events;
