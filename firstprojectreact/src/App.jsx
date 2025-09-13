// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'
import Calculator from './components/Calculator'
import { Container, Row, Col } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
      <Calculator/>
    </>
    // <Container className="mt-4">
    // <Row>
    //   <Col md={6} xs={12}><Card fullName={"AMEEN"} className={"B.Tech CSE"} mobile={"984623561"} admnNo={"6839"}/></Col>
    //   <Col md={6} xs={12}><Card fullName={"AFTHAB"} className={"B.Tech AI"} mobile={"643464886"} admnNo={"7854"}/></Col>
    // </Row>
    // </Container>
  )
}

export default App
