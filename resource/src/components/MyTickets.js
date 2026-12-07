import { Container, Row, Col, Table, Button, Form, Card } from 'react-bootstrap';
import { FaTicketAlt, FaFilm } from "react-icons/fa"
import movies from '../data/movie';
export default function MyTickets() {
    const buy = () => { }
    return (
        <Container>
            <Row>
                <h3>MY TICKETS</h3>
            </Row>
            <Row>
                <Table>
                    <thead>
                        <tr>
                        <th>Movie Name</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td></td>
                        </tr>
                    </tbody>
                </Table>
            </Row>
            

        </Container>
    )
}