import { useMemo, useState } from 'react';
import { Col, Form, Row } from 'react-bootstrap';
import StudentCard from '../components/StudentCard';

function Students({ students }) {
    // State stores the search text, selected major, and GPA sort order.
    const [searchText, setSearchText] = useState('');
    const [selectedMajor, setSelectedMajor] = useState('all');
    const [gpaSort, setGpaSort] = useState('none');

    // Filter by search and major, then sort the matching students by GPA.
    const visibleStudents = useMemo(() => {
        const matchingStudents = students.filter((student) => {
            const searchData = `${student.name} ${student.id} ${student.major}`;
            const matchesSearch = searchData.toLowerCase().includes(searchText.toLowerCase());
            const matchesMajor = selectedMajor === 'all' || student.major === selectedMajor;
            return matchesSearch && matchesMajor;
        });

        if (gpaSort === 'ascending') {
            matchingStudents.sort((studentA, studentB) => studentA.gpa - studentB.gpa);
        } else if (gpaSort === 'descending') {
            matchingStudents.sort((studentA, studentB) => studentB.gpa - studentA.gpa);
        }

        return matchingStudents;
    }, [students, searchText, selectedMajor, gpaSort]);

    return (
        <>
            <div className="mb-4">
                <Row className="g-3 align-items-end">
                    <Col md={4}>
                        <Form.Label htmlFor="student-search">Search students</Form.Label>
                        <Form.Control
                            id="student-search"
                            type="search"
                            placeholder="Search by name or ID"
                            value={searchText}
                            onChange={(event) => setSearchText(event.target.value)}
                        />
                    </Col>
                    <Col sm={6} md={3}>
                        <Form.Select
                            id="major-filter"
                            value={selectedMajor}
                            onChange={(event) => setSelectedMajor(event.target.value)}
                        >
                            <option value="all">All majors</option>
                            <option value="SE">SE</option>
                            <option value="BA">BA</option>
                            <option value="MC">MC</option>
                        </Form.Select>
                    </Col>
                    <Col sm={6} md={3}>
                        <Form.Select
                            id="gpa-sort"
                            value={gpaSort}
                            onChange={(event) => setGpaSort(event.target.value)}
                        >
                            <option value="none">Default order</option>
                            <option value="ascending">Lowest first</option>
                            <option value="descending">Highest first</option>
                        </Form.Select>
                    </Col>
                    <Col md={2}>
                        <p className="page-subtitle mb-2"><strong>Total:</strong> {visibleStudents.length} students</p>
                    </Col>
                </Row>
            </div>

            {visibleStudents.length > 0 ? (
                <Row className="g-3">
                    {visibleStudents.map((student) => (
                        <Col key={student.id} sm={6} lg={4}>
                            <StudentCard student={student} />
                        </Col>
                    ))}
                </Row>
            ) : (
                <div className="empty-state">No students match your search. Try another name, ID or major.</div>
            )}
        </>
    );
}

export default Students;
