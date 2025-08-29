import React, { useEffect, useState } from 'react';
import api from '../api/axios.js';
import ProductCard from '../components/ProductCard.jsx';
import { Container, Row, Col, Button, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function ProductsList() {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [target, setTarget] = useState(null);
  const nav = useNavigate();

  const fetch = async () => {
    const res = await api.get('/products');
    setProducts(res.data);
  };

  useEffect(() => {
    fetch();
  }, []);

  const askDelete = (product) => {
    setTarget(product);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    await api.delete(`/products/${target.id}`);
    setShowModal(false);
    setTarget(null);
    fetch();
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">PRODUTOS</h3>
        <Button onClick={() => nav('/products/new')} variant="primary">
          Novo Produto
        </Button>
      </div>

      <Row className="row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {products.map((product) => (
          <Col key={product.id}>
            <ProductCard product={product} onDelete={askDelete} />
          </Col>
        ))}
      </Row>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirmar deleção</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Deseja realmente deletar <b>{target?.nome}</b>?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Confirmar
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
