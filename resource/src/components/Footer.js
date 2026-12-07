import { Container, Row, Col, Table, Button, Form } from 'react-bootstrap';
import { FaCopyright } from "react-icons/fa"
import movies from '../data/movie'
export default function Footer() {
    return(
        <Container>
            <div className="text-center">
                <h6>{"Tran Nhat Minh - HE180070 - "}<FaCopyright /></h6>
            </div>
            

        </Container>
    )
}