import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Container, Form, Button } from 'react-bootstrap';
import { v4 as uuidv4 } from 'uuid';

export default function ProductForm() {
  const { id } = useParams();
  const nav = useNavigate();
  const [prodId, setProdId] = useState(id && id !== 'new' ? id : uuidv4());

  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [imagem, setImagem] = useState('');

  useEffect(() => {
    if (id && id !== 'new') {
      api.get(`/products/${id}`).then(r => {
        setNome(r.data.nome);
        setPreco(r.data.preco);
        setImagem(r.data.imagem);
        setProdId(r.data.id ?? id);
      });
    }
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    const payload = { id: (id && id !== 'new') ? id : prodId, nome, preco: Number(preco), imagem };
    if (id && id !== 'new') {
      await api.put(`/products/${id}`, payload);
    } else {
      await api.post('/products', payload);
    }
    nav('/products');
  }

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', width: '400px', backgroundColor: '#ffff' }}>
        <Button
          variant="link"
          onClick={() => nav(-1)}
          style={{ position: 'fixed', top: '20px', left: '20px', fontSize: '0.8rem' }}
        >
          ← Voltar
        </Button>


        <h3 className="text-center">{id && id !== 'new' ? 'Editar produto' : 'Novo produto'}</h3>

        <Form onSubmit={submit}>
          <Form.Group className='mb-3 d-flex align-items-center'>
            <Form.Label style={{ width: '120px', marginBottom: 0 }}>ID</Form.Label>
            <Form.Control value={prodId} readOnly />
          </Form.Group>

          <Form.Group className='mb-3 d-flex align-items-center'>
            <Form.Label style={{ width: '120px', marginBottom: 0 }}>Nome</Form.Label>
            <Form.Control value={nome} onChange={e => setNome(e.target.value)} required />
          </Form.Group>

          <Form.Group className='mb-3 d-flex align-items-center'>
            <Form.Label style={{ width: '120px', marginBottom: 0 }}>Preço</Form.Label>
            <Form.Control value={preco} onChange={e => setPreco(e.target.value)} required type='number' step='0.01' />
          </Form.Group>

          <Form.Group className='mb-3 d-flex align-items-center'>
            <Form.Label style={{ width: '120px', marginBottom: 0 }}>URL da imagem</Form.Label>
            <Form.Control value={imagem} onChange={e => setImagem(e.target.value)} required />
          </Form.Group>

          <div className="d-flex justify-content-center">
            <Button type='submit'>Salvar</Button>
          </div>
        </Form>
      </div>
    </Container>
  );
}
