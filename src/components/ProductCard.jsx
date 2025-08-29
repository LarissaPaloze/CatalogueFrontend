import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function ProductCard({ product, onDelete }) {
  const nav = useNavigate();

  return (

<Card  style={{ minHeight: '240px', width: '280px'  }}> 
  <Card.Body
    style={{ cursor: 'pointer' }}
    onClick={() => nav(`/products/${product.id}`)}
  >
    <div className="d-flex align-items-center">
      <img
        src={product.imagem}
        alt={product.nome}
        style={{
          width: 140, 
          height: 140, 
          objectFit: 'cover',
          borderRadius: '50%',
          marginRight: '2rem',
        }}
      />
      <div className="flex-grow-1">
        <Card.Title className="mb-2">{product.nome}</Card.Title>
        <Card.Text>R$ {product.preco}</Card.Text>
      </div>
    </div>

    <div className="d-flex justify-content-evenly mt-3">
      <Button
        variant="outline-primary"
        onClick={(e) => {
          e.stopPropagation();
          nav(`/products/${product.id}/edit`);
        }}
      >
        ✏️Editar
      </Button>
      <Button
        variant="outline-danger"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(product);
        }}
      >
        ❌Deletar
      </Button>
    </div>
  </Card.Body>
</Card>

  );
}
