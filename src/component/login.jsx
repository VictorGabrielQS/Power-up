import React from "react";
import "../style/Login.css";
import logo from "../assets/icon_power_up.svg";

export default function Login() {
  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          {/* Apenas a logo */}
          <h1 className="login-logo">
            <img src={logo} alt="logo" className="logo-main" />
          </h1>
        </div>

        <div className="login-inputs">
          <div className="input-group">
            <input type="text" placeholder="Usuário" />
            <i className="fa fa-user" />
          </div>

          <div className="input-group">
            <input type="password" placeholder="Senha" />
            <i className="fa fa-eye-slash" />
          </div>

          <button className="login-button">ENTRAR</button>
        </div>
      </div>
    </div>
  );
}
