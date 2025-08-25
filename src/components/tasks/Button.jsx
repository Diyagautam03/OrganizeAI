const Button = ({ icon, ...rest }) => {
  return (
    <button className="cursor-pointer" {...rest}>
      {icon}
    </button>
  );
};
export default Button;
