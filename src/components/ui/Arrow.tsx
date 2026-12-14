export function Arrow({ direction = 'diagonal' }: { direction?: 'diagonal' | 'down' | 'up' }) {
  const path = direction === 'down' ? 'M12 4v16m-6-6 6 6 6-6' : direction === 'up' ? 'M12 20V4m-6 6 6-6 6 6' : 'M6 18 18 6M6 6h12v12';
  return <svg className="arrow-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>;
}
