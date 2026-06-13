export function SettingsPage() {
  return (
    <section>
      <header className="page-header">
        <div>
          <h1>Настройки</h1>
          <p>Справочники, параметры уведомлений и интеграции карт.</p>
        </div>
      </header>
      <div className="settings-grid">
        <label><span>Push provider</span><input value="Expo Notifications" readOnly /></label>
        <label><span>Map provider</span><input value="OpenStreetMap / Google Maps" readOnly /></label>
        <label><span>Default currency</span><input value="RUB" readOnly /></label>
      </div>
    </section>
  );
}
