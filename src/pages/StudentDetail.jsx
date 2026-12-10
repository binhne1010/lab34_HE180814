import { Card, Col, Row } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';

function StudentDetail({ students }) {
  const { studentId } = useParams();
  const student = students.find((item) => item.id === studentId);

  if (!student) {
    return <div className="empty-state">Student not found. <Link to="/students">Return to the student list</Link>.</div>;
  }

  return (
    <Card className="detail-card">
      <Card.Body>
        <Link to="/students" className="small">Back to students</Link>
        <div className="d-flex align-items-center gap-3 mt-4 mb-4">
          <div className="student-avatar" style={{ width: 64, height: 64, fontSize: '1.4rem' }}>
            {student.name.split(' ').slice(-1)[0].slice(0, 1)}
          </div>
          <div>
            <h1 className="page-title fs-3">{student.name}</h1>
            <div className="student-id">{student.id}</div>
          </div>
        </div>
        <Row className="g-3">
          <Col sm={6}>
            <Card><Card.Body><div className="text-muted">Major</div><div className="fs-5 mt-2">{student.major}</div></Card.Body></Card>
          </Col>
          <Col sm={6}>
            <Card><Card.Body><div className="text-muted">Grade point average</div><div className="fs-5 mt-2">{student.gpa.toFixed(2)}</div></Card.Body></Card>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
}

export default StudentDetail;
