import { Container, Row, Col, Table, Button, Form } from 'react-bootstrap';
import { FaTicketAlt, FaFilm, FaHome } from "react-icons/fa"
import movies from '../data/movie';
export default function Header() {
    return (
        <Container>
            <h4>
                <FaFilm />{" | "}<FaHome />{" | Movies | Now Showing | My Tickets"}
            </h4>
        </Container>
    )
}