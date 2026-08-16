export function getEventStatus(dateStr?: string, timeStr?: string): 'upcoming' | 'completed' {
  if (!dateStr) return 'upcoming';
  
  const parts = dateStr.split('-');
  if (parts.length !== 3) return 'upcoming';
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1; // 0-indexed
  const day = parseInt(parts[2], 10);
  
  let hours = 23;
  let minutes = 59;
  let seconds = 59;
  
  if (timeStr) {
    const cleanTime = timeStr.trim().toLowerCase();
    const match12 = cleanTime.match(/^(\d{1,2}):(\d{2})\s*(am|pm)$/);
    const match24 = cleanTime.match(/^(\d{1,2}):(\d{2})$/);
    if (match12) {
      let h = parseInt(match12[1], 10);
      const m = parseInt(match12[2], 10);
      const isPm = match12[3] === 'pm';
      if (isPm && h < 12) h += 12;
      if (!isPm && h === 12) h = 0;
      hours = h;
      minutes = m;
      seconds = 0;
    } else if (match24) {
      hours = parseInt(match24[1], 10);
      minutes = parseInt(match24[2], 10);
      seconds = 0;
    } else {
      const nums = cleanTime.match(/\d+/g);
      if (nums && nums.length >= 1) {
        let h = parseInt(nums[0], 10);
        const m = nums[1] ? parseInt(nums[1], 10) : 0;
        const isPm = cleanTime.includes('pm');
        if (isPm && h < 12) h += 12;
        hours = h;
        minutes = m;
        seconds = 0;
      }
    }
  }
  
  const eventDate = new Date(year, month, day, hours, minutes, seconds, 0);
  return eventDate < new Date() ? 'completed' : 'upcoming';
}
