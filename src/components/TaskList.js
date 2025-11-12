import React from 'react';
import { Button, Card, Badge } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrashAlt } from '@fortawesome/free-solid-svg-icons';

const getPriorityVariant = (priority) => {
  switch (priority) {
    case 'High':
      return 'danger';
    case 'Medium':
      return 'warning';
    case 'Low':
      return 'success';
    default:
      return 'secondary';
  }
};

const getStatusVariant = (status) => {
  switch (status) {
    case 'To Do':
      return 'secondary';
    case 'In Progress':
      return 'info';
    case 'Done':
      return 'dark';
    default:
      return 'secondary';
  }
};

const TaskList = ({ tasks, deleteTask, showEditForm }) => {
  return (
    <div className="task-list-container">
      {tasks.map((task, index) => (
        <Card className="mb-3 task-card shadow-sm" key={index}>
          <Card.Body className="d-flex justify-content-between align-items-center p-3">
            <div className="task-info flex-grow-1">
              <div className="task-name-wrapper mb-2">
                <span className="task-label">Task:</span> 
                <span className="task-name-text ms-2">{task.name}</span>
              </div>
              
              <div className="d-flex align-items-center flex-wrap">
                <div className="me-4">
                  <span className="task-label">Priority:</span>
                  <Badge 
                    pill 
                    bg={getPriorityVariant(task.priority)} 
                    className="ms-1 priority-badge">
                    {task.priority}
                  </Badge>
                </div>
                
                <div>
                  <span className="task-label">Status:</span>
                  <Badge 
                    bg={getStatusVariant(task.status)} 
                    className="ms-1 status-badge">
                    {task.status}
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="task-actions ms-3 d-flex align-items-center">
              <div className={`status-circle me-3 ${task.status === 'Done' ? 'done' : 'not-done'}`}></div> 
              
              <Button 
                variant="link" 
                className="text-primary p-1 me-2" 
                onClick={() => showEditForm(task)}>
                <FontAwesomeIcon icon={faEdit} />
              </Button>
              <Button 
                variant="link" 
                className="text-danger p-1" 
                onClick={() => deleteTask(task.id)}>
                <FontAwesomeIcon icon={faTrashAlt} />
              </Button>
            </div>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
};

export default TaskList;