import { useRouteError, useNavigate } from "react-router-dom";

export default function ErrorBoundary() {
  const error = useRouteError();
  const navigate = useNavigate();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '20px',
      textAlign: 'center',
      backgroundColor: '#f8f9fa'
    }}>
      <div style={{
        maxWidth: '600px',
        padding: '40px',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}>
        <h1 style={{ fontSize: '72px', margin: '0', color: '#dc3545' }}>⚠️</h1>
        <h2 style={{ fontSize: '32px', margin: '20px 0', color: '#333' }}>
          Xatolik yuz berdi
        </h2>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '10px' }}>
          {error?.statusText || error?.message || "Kutilmagan xatolik yuz berdi"}
        </p>
        {error?.status && (
          <p style={{ fontSize: '16px', color: '#999', marginBottom: '30px' }}>
            Status: {error.status}
          </p>
        )}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            ← Orqaga
          </button>
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            🏠 Bosh sahifa
          </button>
        </div>
      </div>
    </div>
  );
}
