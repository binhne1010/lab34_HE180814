import { Button, Card, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home({ students }) {
  // Count how many students belong to each major.
  const majorCounts = students.reduce((counts, student) => {
    counts[student.major] = (counts[student.major] || 0) + 1;
    return counts;
  }, {});

  return (
    <div>
      <h1 className="mb-4">Student Management System</h1>

      <Row className="g-3">
        <Col xs={6} md={3}>
          <Card><Card.Body>
            <Card.Title>Total Students</Card.Title>
            <Card.Text className="fs-2 fw-bold">{students.length}</Card.Text>
          </Card.Body></Card>
        </Col>
        <Col xs={6} md={3}>
          <Card><Card.Body>
            <Card.Title>SE</Card.Title>
            <Card.Text className="fs-2 fw-bold">{majorCounts.SE || 0}</Card.Text>
          </Card.Body></Card>
        </Col>
        <Col xs={6} md={3}>
          <Card><Card.Body>
            <Card.Title>BA</Card.Title>
            <Card.Text className="fs-2 fw-bold">{majorCounts.BA || 0}</Card.Text>
          </Card.Body></Card>
        </Col>
        <Col xs={6} md={3}>
          <Card><Card.Body>
            <Card.Title>MC</Card.Title>
            <Card.Text className="fs-2 fw-bold">{majorCounts.MC || 0}</Card.Text>
          </Card.Body></Card>
        </Col>
      </Row>

      <div className="mt-4">
        <Button as={Link} to="/students">View Student List</Button>
      </div>
    </div>
  );
}

export default Home;
