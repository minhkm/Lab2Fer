import { Container, Row, Col, Table, Button, Form, Card } from 'react-bootstrap';
import { FaTicketAlt, FaFilm } from "react-icons/fa"
import movies from '../data/movie';
export default function MovieCard() {
    const buy = () => { }
    return (
        <Container>
            <Row>
                <h3>NOW SHOWING</h3>
            </Row>
            <Row className="g-3"> {/* g-3 tạo khoảng cách giữa các card */}
                {movies.map((c, index) => (
                    <Col key={index} xs={12} sm={6} md={4}>
                        <Card >
                            <Card.Body className="p-0 text-center">
                                <div className="text-center mb-2">
                                    <FaFilm size={64} />
                                </div>
                                <h4>{c.name}</h4>
                                <br />
                                <h4>{c.availableTickets > 0 ? 'AVAILABLE' : 'OUT OF STOCK'}</h4>
                                <h5>{c.price} vnd</h5>
                                <Button className=''
                                    onClick={() => buy(
                                    )}
                                >
                                    BUY TICKET
                                </Button>

                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

        </Container>
    )
}