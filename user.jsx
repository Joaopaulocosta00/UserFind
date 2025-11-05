import React, { useState, useEffect } from 'react';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = search
      ? `Usuários Filtrados (${filteredUsers.length})`
      : 'Lista Completa de Usuários';
  }, [search]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Erro ao buscar usuários:', error);
        setLoading(false);
      });
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.username.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase()) ||
    user.company.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <div className="container">Carregando usuários...</div>;
  }

  return (
    <div className="container">
      <h1>🔍 Pesquisa de Usuários</h1>

      <div className="search-bar">
        <input
          type="text"
          className={`search ${search ? "active" : ""}`}
          placeholder="Pesquisar por Nome, Usuário, Email ou Empresa..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={() => setSearch('')} disabled={!search}>
          Limpar Filtro
        </button>
      </div>

      <p>Mostrando **{filteredUsers.length}** de **{users.length}** usuários encontrados.</p>

      <hr />

      <div className="user-list">
        {filteredUsers.length === 0 && search && <p>Nenhum usuário encontrado com "{search}".</p>}
        {filteredUsers.map(user => (
          <div key={user.id} className="user-card">
            <h3>👤 {user.name}</h3>
            <p>@ {user.username}</p>
            <p>📧 {user.email}</p>
            <p>🏢 {user.company.name}</p>
            <p>🌐 **{user.website}**</p>
          </div>
        ))}
      </div>

      <footer className="footer">
        <p>&copy; 2025 Aplicação de Usuários Simples</p>
      </footer>
    </div>
  );
};

export default UserList;