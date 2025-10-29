// src/components/layout/Footer.js
import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="app-footer">
      <p>
        © {new Date().getFullYear()} Project Management System. All rights
        reserved.
      </p>
    </footer>
  );
}

export default Footer;
