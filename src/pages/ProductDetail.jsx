import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Container, Card, Row, Col, Button } from 'react-bootstrap';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`).then(r => setProduct(r.data));
  }, [id]);

    const nav = useNavigate();
  

  if (!product) return <div className="text-center mt-5 fs-4 fw-semibold text-muted">Carregando...</div>;

  return (
    <Container 
      className="d-flex justify-content-center align-items-center" 
      style={{ minHeight: '100vh' }}
    >
      <Button 
    variant="link" 
    onClick={() => nav(-1)} 
    style={{ position: 'fixed', top: '20px', left: '20px', fontSize: '0.8rem' }}
  >
    ← Voltar
  </Button>
      <Card className="shadow-md border-0 rounded-4 overflow-hidden w-75">
        <Row className="g-0">
          <Col md={6} className="d-flex align-items-center justify-content-center bg-light p-4">
            <Card.Img
              variant="top"
              src={product.imagem}
              className="img-fluid rounded-3 shadow-sm"
              style={{ objectFit: 'cover', maxHeight: '420px', width: '100%' }}
            />
          </Col>
          <Col md={6} className="d-flex align-items-center justify-content-center">
            <Card.Body className="p-5 text-center">
              <Card.Title className="fs-1 fw-bold mb-3 text-dark">{product.nome}</Card.Title>

              <Card.Subtitle className="mb-3 text-muted">ID: {product.id}</Card.Subtitle>

              <Card.Text className="fs-3 fw-semibold text-success mb-4">
                R$ {product.preco}
              </Card.Text>
            </Card.Body>
          </Col>
        </Row>
      </Card>
    </Container>
  );
}
