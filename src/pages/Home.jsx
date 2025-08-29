import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, InputGroup } from 'react-bootstrap';
import { PersonFill, LockFill, ArrowRight } from 'react-bootstrap-icons';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Home(){
 const [isRegister, setIsRegister] = useState(false);
 const [email, setEmail] = useState('');
 const [senha, setSenha] = useState('');
 const nav = useNavigate();

 const submit = async (e) => {
   e.preventDefault();
   try {
     if (isRegister) {
       await api.post('/usuarios/registra', { email, senha });
       alert('Registrado com sucesso! Agora faça login.');
       setIsRegister(false);
     } else {
       const res = await api.post('/usuarios/login', { email, senha });
       const token = res.data.token;
       localStorage.setItem('token', token);
       api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
       nav('/products');
     }
   } catch (err) {
     console.error(err);
     alert('Erro: ' + (err.response?.data?.error || err.message));
   }
 };

 return (
   <div style={{ backgroundImage: 'url(https://picsum.photos/seed/bg/1600/900)', backgroundSize: 'cover', minHeight: '100vh', display:'flex', alignItems:'center', justifyContent:'center', position: 'relative' }}>
     <div style={{position:'absolute',left:0,right:0,top:0,bottom:0, background:'rgba(255,255,255,0.4)'}} />
     <Container style={{zIndex:2}}>
       <Row className="justify-content-center">
         <Col md={4}>
           <Card style={{ width: '100%', height: 'auto', padding: '2rem', display:'flex', justifyContent:'center' }}>
             <Card.Body>
               <Form onSubmit={submit} className="d-flex flex-column align-items-center">
                 <InputGroup className="mb-3">
                   <InputGroup.Text><PersonFill /></InputGroup.Text>
                   <Form.Control type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
                 </InputGroup>
                 <InputGroup className="mb-4">
                   <InputGroup.Text><LockFill /></InputGroup.Text>
                   <Form.Control type="password" placeholder="Senha" value={senha} onChange={e => setSenha(e.target.value)} required />
                 </InputGroup>
                 <Button variant="primary" type="submit" className="w-100 mb-2">
                   {isRegister ? <>Cadastrar <ArrowRight /></> : <>Login <ArrowRight /></>}
                 </Button>
                 <Button variant="link" onClick={() => setIsRegister(s => !s)}>
                   {isRegister ? 'Ir para Login' : 'Ir para Cadastro'}
                 </Button>
               </Form>
             </Card.Body>
           </Card>
         </Col>
       </Row>
     </Container>
   </div>
 );
}
