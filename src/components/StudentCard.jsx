import { Badge, Button, Card, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function StudentCard({ student }) {
    return (
        <Card className="student-card">
            <Card.Body>
                <div className="d-flex align-items-center gap-3">
                    <div className="student-avatar">
                        {student.name.split(' ').slice(-1)[0].slice(0, 1)}
                    </div>
                    <div className="min-w-0 flex-grow-1">
                        <div className="student-id">{student.id}</div>

                        <div className="student-name d-block">
                            {student.name}
                        </div>
                    </div>
                </div>

                <div className="student-meta">
                    <span>Major <Badge bg="light" text="primary">{student.major}</Badge></span>
                    <span>GPA <strong className="text-dark">{student.gpa.toFixed(2)}</strong></span>
                </div>
                <Row>
                    <Col>
                        <Button as={Link} to={`/students/${student.id}`} variant="outline-primary" size="sm" className="w-100 mt-3">
                            View profile
                        </Button>
                    </Col>
                    <Col>
                        <Button variant="outline-primary" size="sm" className="w-100 mt-3">
                            Favourite
                        </Button>
                    </Col>
                </Row>

            </Card.Body>
        </Card>
    );
}

export default StudentCard;
