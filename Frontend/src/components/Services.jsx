import './Services.css';
import services from '../data/services';

function Services() {
  return (
    <div className="services-container">
      <div className="services-heading">
        <span></span>
        <h3 className="services-title">Our Services</h3>
        <span></span>
      </div>

      <div className="services-list">
        {services.map((service) => (
          <div className="service-card" key={service.id}>
            <img src={`/images/services/${service.image}`} alt={service.name} />
            <h4>{service.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
