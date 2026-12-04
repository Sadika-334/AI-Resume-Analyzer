
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiSave,
  FiBell,
  FiShield,
  FiArrowLeft,
  FiCheckCircle,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

function Settings() {
  const navigate = useNavigate();

  let user = {};
  try {
    const storedUser = localStorage.getItem("currentUser");
    user = storedUser ? JSON.parse(storedUser) : {};
  } catch {
    user = {};
  }

  const [name, setName] = useState(
    user.name || user.username || "Student"
  );

  const [email, setEmail] = useState(
    localStorage.getItem("userEmail") || user.email || ""
  );

  const [notifications, setNotifications] = useState(
    localStorage.getItem("notifications") !== "false"
  );

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [message, setMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const handleSave = (e) => {
    e.preventDefault();

    const updatedUser = {
      ...user,
      name,
      email,
    };

    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    localStorage.setItem("userEmail", email);
    localStorage.setItem("notifications", String(notifications));

    setMessage("Settings saved successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    setPasswordMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordMessage("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordMessage("New password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage("New password and confirm password do not match.");
      return;
    }

    setPasswordMessage(
      "Password form validated. Backend connection is required to actually update your password."
    );

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const PasswordField = ({
    label,
    value,
    onChange,
    visible,
    setVisible,
    placeholder,
  }) => (
    <div className="settings-field">
      <label>{label}</label>
      <div className="password-input-wrapper">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required
        />
        <button
          type="button"
          className="password-eye"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <FiEyeOff /> : <FiEye />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="settings-page">
      <style>{`
        * { box-sizing: border-box; }

        .settings-page {
          min-height: 100vh;
          background: #F6F1FF;
          padding: 35px;
          font-family: Arial, sans-serif;
          color: #334155;
        }

        .settings-container {
          max-width: 1050px;
          margin: auto;
        }

        .settings-back {
          border: none;
          background: white;
          color: #7C3AED;
          padding: 11px 17px;
          border-radius: 10px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 9px;
          font-weight: 600;
          margin-bottom: 25px;
        }

        .settings-heading h1 {
          color: #38205F;
          font-size: 30px;
          margin: 0 0 9px;
        }

        .settings-heading p {
          color: #64748B;
          margin-bottom: 28px;
        }

        .settings-card {
          background: white;
          border: 1px solid #E9DDFB;
          border-radius: 17px;
          padding: 27px;
          margin-bottom: 22px;
          box-shadow: 0 5px 20px rgba(90,50,140,0.04);
        }

        .settings-card-heading {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 23px;
        }

        .settings-icon {
          background: #F1E9FF;
          color: #7C3AED;
          width: 43px;
          height: 43px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          font-size: 20px;
        }

        .settings-card-heading h2 {
          color: #38205F;
          font-size: 19px;
          margin: 0 0 5px;
        }

        .settings-card-heading p {
          margin: 0;
          color: #94A3B8;
          font-size: 13px;
        }

        .settings-field { margin-bottom: 19px; }

        .settings-field label {
          display: block;
          font-weight: 600;
          font-size: 14px;
          margin-bottom: 9px;
          color: #475569;
        }

        .settings-field input {
          width: 100%;
          padding: 13px 15px;
          border: 1px solid #E2D8F0;
          border-radius: 10px;
          outline: none;
          font-size: 14px;
          color: #334155;
          background: white;
        }

        .settings-field input:focus {
          border-color: #8B5CF6;
          box-shadow: 0 0 0 3px #8B5CF620;
        }

        .password-input-wrapper { position: relative; }

        .password-input-wrapper input { padding-right: 48px; }

        .password-eye {
          position: absolute;
          right: 13px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          color: #7C3AED;
          cursor: pointer;
          font-size: 18px;
          display: flex;
        }

        .settings-save, .password-submit {
          background: linear-gradient(135deg,#7C3AED,#A855F7);
          color: white;
          border: none;
          border-radius: 10px;
          padding: 13px 22px;
          display: flex;
          align-items: center;
          gap: 9px;
          font-weight: 600;
          cursor: pointer;
        }

        .settings-save:hover, .password-submit:hover { opacity: 0.9; }

        .settings-toggle-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
        }

        .settings-toggle-row h3 {
          color: #38205F;
          font-size: 15px;
          margin: 0 0 6px;
        }

        .settings-toggle-row p {
          color: #94A3B8;
          font-size: 13px;
          margin: 0;
        }

        .settings-toggle {
          width: 48px;
          height: 26px;
          border-radius: 20px;
          border: none;
          cursor: pointer;
          position: relative;
          flex-shrink: 0;
        }

        .settings-toggle::after {
          content: "";
          position: absolute;
          width: 20px;
          height: 20px;
          background: white;
          border-radius: 50%;
          top: 3px;
          transition: 0.2s;
        }

        .settings-toggle.on { background: #7C3AED; }
        .settings-toggle.on::after { right: 3px; }
        .settings-toggle.off { background: #CBD5E1; }
        .settings-toggle.off::after { left: 3px; }

        .settings-plan {
          background: #F8F3FF;
          border: 1px solid #E9DDFB;
          border-radius: 12px;
          padding: 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
        }

        .settings-plan h3 {
          color: #38205F;
          margin: 0 0 6px;
          font-size: 16px;
        }

        .settings-plan p {
          color: #64748B;
          margin: 0;
          font-size: 13px;
        }

        .settings-free {
          background: #EDE9FE;
          color: #7C3AED;
          padding: 8px 13px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
        }

        .settings-message {
          background: #ECFDF5;
          color: #047857;
          padding: 13px;
          border-radius: 10px;
          margin-bottom: 18px;
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 14px;
        }

        .password-message {
          background: #F5F3FF;
          color: #6D28D9;
          padding: 13px;
          border-radius: 10px;
          margin-bottom: 18px;
          font-size: 14px;
          line-height: 1.5;
        }

        @media(max-width:600px) {
          .settings-page { padding: 18px; }
          .settings-card { padding: 20px; }
          .settings-heading h1 { font-size: 25px; }
          .settings-plan {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <div className="settings-container">
        <button
          className="settings-back"
          onClick={() => navigate("/dashboard")}
        >
          <FiArrowLeft /> Back to Dashboard
        </button>

        <div className="settings-heading">
          <h1>Settings</h1>
          <p>Manage your profile and account preferences.</p>
        </div>

        {message && (
          <div className="settings-message">
            <FiCheckCircle /> {message}
          </div>
        )}

        <form onSubmit={handleSave}>
          <div className="settings-card">
            <div className="settings-card-heading">
              <div className="settings-icon"><FiUser /></div>
              <div>
                <h2>Profile Settings</h2>
                <p>Update your personal information.</p>
              </div>
            </div>

            <div className="settings-field">
              <label>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="settings-field">
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button className="settings-save" type="submit">
              <FiSave /> Save Changes
            </button>
          </div>
        </form>

        <div className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-icon"><FiBell /></div>
            <div>
              <h2>Notification Preferences</h2>
              <p>Manage your notification preferences.</p>
            </div>
          </div>

          <div className="settings-toggle-row">
            <div>
              <h3>Enable Notifications</h3>
              <p>Save your notification preference.</p>
            </div>

            <button
              type="button"
              className={`settings-toggle ${notifications ? "on" : "off"}`}
              onClick={() => setNotifications(!notifications)}
              aria-label="Toggle notifications"
              aria-pressed={notifications}
            />
          </div>
        </div>

        {/* CHANGE PASSWORD */}
        <div className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-icon"><FiLock /></div>
            <div>
              <h2>Change Password</h2>
              <p>Update your account password.</p>
            </div>
          </div>

          {passwordMessage && (
            <div className="password-message">{passwordMessage}</div>
          )}

          <form onSubmit={handlePasswordChange}>
            <PasswordField
              label="Current Password"
              value={currentPassword}
              onChange={setCurrentPassword}
              visible={showCurrent}
              setVisible={setShowCurrent}
              placeholder="Enter current password"
            />

            <PasswordField
              label="New Password"
              value={newPassword}
              onChange={setNewPassword}
              visible={showNew}
              setVisible={setShowNew}
              placeholder="Enter new password"
            />

            <PasswordField
              label="Confirm New Password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              visible={showConfirm}
              setVisible={setShowConfirm}
              placeholder="Confirm new password"
            />

            <button className="password-submit" type="submit">
              <FiLock /> Change Password
            </button>
          </form>
        </div>

        <div className="settings-card">
          <div className="settings-card-heading">
            <div className="settings-icon"><FiShield /></div>
            <div>
              <h2>Account & Security</h2>
              <p>Your account information.</p>
            </div>
          </div>

          <div className="settings-plan">
            <div>
              <h3>Student Plan</h3>
              <p>Core resume analysis is completely free for students.</p>
            </div>
            <span className="settings-free">Free Access</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
