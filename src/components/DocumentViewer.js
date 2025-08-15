import React, { useState, useEffect } from 'react';
import Modal from 'react-modal';
import '../App.css';

Modal.setAppElement('#root'); // Fix for react-modal accessibility

const DocumentViewer = () => {
  const [data, setData] = useState(null);
  const [year, setYear] = useState('');
  const [course, setCourse] = useState('');
  const [branch, setBranch] = useState('');
  const [courseYear, setCourseYear] = useState('');
  const [semester, setSemester] = useState('');
  const [subject, setSubject] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fileUrl, setFileUrl] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/data.json') 
      .then((response) => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      })
      .then((jsonData) => {
        setData(jsonData);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching JSON:', error);
        setIsLoading(false);
        alert('Failed to load document data.');
      });
  }, []);

  const handleView = () => {
    if (!data) {
      alert('Data is still loading. Please try again later.');
      return;
    }
    if (year && course && branch && courseYear && semester && subject) {
      const selectedFile = data?.[year]?.[course]?.[branch]?.[courseYear]?.[semester]?.[subject];
      if (selectedFile) {
        setFileUrl(selectedFile);
        setIsModalOpen(true);
      } else {
        alert('File not found for the selected options!');
      }
    } else {
      alert('Please select all options!');
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Document Viewer</h1>

      {isLoading ? (
        <p className="loading">Loading data...</p>
      ) : (
        <div className="form-container">
          {/* Year Dropdown */}
          <div className="form-group">
            <label htmlFor="year">Year:</label>
            <select
              id="year"
              value={year}
              onChange={(e) => {
                setYear(e.target.value);
                setCourse('');
                setBranch('');
                setCourseYear('');
                setSemester('');
                setSubject('');
              }}
              className="dropdown"
            >
              <option value="">Select Year</option>
              {Object.keys(data || {}).map((yearKey) => (
                <option key={yearKey} value={yearKey}>{yearKey}</option>
              ))}
            </select>
          </div>

          {/* Course Dropdown */}
          <div className="form-group">
            <label htmlFor="course">Course:</label>
            <select
              id="course"
              value={course}
              onChange={(e) => {
                setCourse(e.target.value);
                setBranch('');
                setCourseYear('');
                setSemester('');
                setSubject('');
              }}
              className="dropdown"
              disabled={!year}
            >
              <option value="">Select Course</option>
              {year && Object.keys(data[year] || {}).map((courseKey) => (
                <option key={courseKey} value={courseKey}>{courseKey}</option>
              ))}
            </select>
          </div>

          {/* Branch Dropdown */}
          <div className="form-group">
            <label htmlFor="branch">Branch:</label>
            <select
              id="branch"
              value={branch}
              onChange={(e) => {
                setBranch(e.target.value);
                setCourseYear('');
                setSemester('');
                setSubject('');
              }}
              className="dropdown"
              disabled={!course}
            >
              <option value="">Select Branch</option>
              {course && Object.keys(data[year]?.[course] || {}).map((branchKey) => (
                <option key={branchKey} value={branchKey}>{branchKey}</option>
              ))}
            </select>
          </div>

          {/* Course Year Dropdown */}
          <div className="form-group">
            <label htmlFor="courseYear">Course Year:</label>
            <select
              id="courseYear"
              value={courseYear}
              onChange={(e) => {
                setCourseYear(e.target.value);
                setSemester('');
                setSubject('');
              }}
              className="dropdown"
              disabled={!branch}
            >
              <option value="">Select Course Year</option>
              {branch && Object.keys(data[year]?.[course]?.[branch] || {}).map((courseYearKey) => (
                <option key={courseYearKey} value={courseYearKey}>{courseYearKey}</option>
              ))}
            </select>
          </div>

          {/* Semester Dropdown */}
          <div className="form-group">
            <label htmlFor="semester">Semester:</label>
            <select
              id="semester"
              value={semester}
              onChange={(e) => {
                setSemester(e.target.value);
                setSubject('');
              }}
              className="dropdown"
              disabled={!courseYear}
            >
              <option value="">Select Semester</option>
              {courseYear && Object.keys(data[year]?.[course]?.[branch]?.[courseYear] || {}).map((semesterKey) => (
                <option key={semesterKey} value={semesterKey}>{semesterKey}</option>
              ))}
            </select>
          </div>

          {/* Subject Dropdown */}
          <div className="form-group">
            <label htmlFor="subject">Subject:</label>
            <select
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="dropdown"
              disabled={!semester}
            >
              <option value="">Select Subject</option>
              {semester && Object.keys(data[year]?.[course]?.[branch]?.[courseYear]?.[semester] || {}).map((subjectKey) => (
                <option key={subjectKey} value={subjectKey}>{subjectKey}</option>
              ))}
            </select>
          </div>

          {/* View Button */}
          <div className="form-group">
            <button onClick={handleView} className="view-button">
              View Document
            </button>
          </div>
        </div>
      )}

      {/* Modal */}
      <Modal isOpen={isModalOpen} onRequestClose={closeModal} contentLabel="Document Viewer" className="modal-content" overlayClassName="modal-overlay">
        <div className="modal-container">
          <button onClick={closeModal} className="close-button">Close</button>
          {fileUrl ? <iframe src={fileUrl} title="Document Viewer" className="iframe-viewer"></iframe> : <p>File not found.</p>}
        </div>
      </Modal>
    </div>
  );
};

export default DocumentViewer;
