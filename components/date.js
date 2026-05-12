export default function Date({ dateString }) {
  const date = new Date(dateString);
  return (
    <time dateTime={dateString}>
      {date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
    </time>
  );
}