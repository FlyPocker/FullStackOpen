interface HeaderProps {
  text: string;
}

const Header = (props:HeaderProps) => (<h1>{props.text}</h1>)

export default Header;