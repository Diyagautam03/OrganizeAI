const Tag = ({ text, bgColor }) => {
  return (
    <span
      className="rounded-md px-2 uppercase py-1 text-sm"
      style={{ backgroundColor: bgColor }}
    >
      {text}
    </span>
  );
};
export default Tag;
