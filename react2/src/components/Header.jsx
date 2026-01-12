export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <h1 className="logo">TaxiRide<span>Pro</span></h1>
        <nav>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#booking">Book Now</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}