import { jwtDecode } from "jwt-decode";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const token = localStorage.getItem("token");
  const decoded = jwtDecode(token);
  const role = decoded.role;

  console.log(role);

  const menuAdmin = [
    { to: "/dashboard", lable: "Dashboard" },
    { to: "/dashboard/pesanan", lable: "Pesanan" },
    { to: "/dashboard/produk", lable: "Produk" },
    { to: "/dashboard/Kategori", lable: "Kategori" },
    { to: "/dashboard/pelanggan", lable: "Pelanggan" },
    { to: "/dashboard/kartu", lable: "Kartu" },
    { to: "/dashboard/history", lable: "History" },
  ];

  const menuPelanggan = [
    { to: "/dashboard", lable: "Dashboard" },
    { to: "/dashboard/pesanan", lable: "Pesanan" },
    { to: "/dashboard/history", lable: "History" },
  ];

  const menuList = role === "pelanggan" ? menuPelanggan : menuAdmin;

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <img src="https://picsum.photos/200/200" alt="logo" />
        <h3>PeTIK Niaga</h3>
      </div>
      <ul>
        {menuList.map((menu) => (
          <li key={menu.to}>
            <NavLink
              to={menu.to}
              className={({ isActive }) => (isActive ? "menu active" : "menu")}
              end={menu.to === "/dashboard"}
            >
              {menu.lable}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
