import "../styles/Clients.css";
import {
  Search,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
} from "lucide-react";

function Clients() {
  const clients = [
    {
      id: 1,
      name: "Emmanuel Kamga",
      email: "emmanuel@gmail.com",
      phone: "+237 677 123 456",
      location: "Douala",
      orders: 12,
      avatar: "E",
    },

    {
      id: 2,
      name: "Sophie Ndongo",
      email: "sophie@gmail.com",
      phone: "+237 690 987 111",
      location: "Yaounde",
      orders: 8,
      avatar: "S",
    },

    {
      id: 3,
      name: "Armel Tchoua",
      email: "armel@gmail.com",
      phone: "+237 651 333 999",
      location: "Bafoussam",
      orders: 5,
      avatar: "A",
    },

    {
      id: 4,
      name: "Junior Foka",
      email: "junior@gmail.com",
      phone: "+237 699 555 444",
      location: "Bamenda",
      orders: 16,
      avatar: "J",
    },
  ];

  return (
    <div className="clients-page">

      {/* HEADER */}

      <div className="clients-header">

        <div>
          <h1>Clients</h1>
          <p>Manage all your customers</p>
        </div>

        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search clients..."
          />
        </div>

      </div>

      {/* TABLE */}

      <div className="table-container">

        <table className="clients-table">

          <thead>
            <tr>
              <th>Client</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Location</th>
              <th>Orders</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {clients.map((client) => (
              <tr key={client.id}>

                {/* CLIENT */}

                <td>
                  <div className="client-info">

                    <div className="avatar">
                      {client.avatar}
                    </div>

                    <span>{client.name}</span>

                  </div>
                </td>

                {/* EMAIL */}

                <td>
                  <div className="icon-text">
                    <Mail size={16} />
                    <span>{client.email}</span>
                  </div>
                </td>

                {/* PHONE */}

                <td>
                  <div className="icon-text">
                    <Phone size={16} />
                    <span>{client.phone}</span>
                  </div>
                </td>

                {/* LOCATION */}

                <td>
                  <div className="icon-text">
                    <MapPin size={16} />
                    <span>{client.location}</span>
                  </div>
                </td>

                {/* ORDERS */}

                <td>
                  <div className="icon-text">
                    <ShoppingBag size={16} />
                    <span>{client.orders}</span>
                  </div>
                </td>

                {/* ACTIONS */}

                <td>
                  <div className="actions">
                    <button className="message-btn">
                      Message
                    </button>

                    <button className="view-btn">
                      View
                    </button>
                  </div>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Clients;