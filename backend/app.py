import os
from datetime import datetime
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = os.path.join(os.getcwd(), 'uploads')
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# A simple in-memory storage for our mock data
assignments = {}
submissions = {}
users = {
    'student1@vit.ac.in': {'id': 'S1', 'name': 'Student One'},
    'teacher1@university.edu': {'id': 'T1', 'name': 'Professor Smith'},
}

def get_user_id_from_email(email):
    return users.get(email, {}).get('id', None)

@app.route('/api/assignment', methods=['POST'])
def create_assignment():
    try:
        data = request.form
        file = request.files.get('file')
        
        assignment_id = f'assign_{len(assignments) + 1}'
        assignment_data = {
            'id': assignment_id,
            'course': data['course'],
            'title': data['title'],
            'dueDate': data['dueDate'],
            'file_url': None,
            'is_submitted': False,
        }

        if file:
            filename = f"assignment_{assignment_id}_{file.filename}"
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            file.save(filepath)
            assignment_data['file_url'] = f"/uploads/{filename}"

        assignments[assignment_id] = assignment_data
        return jsonify({"message": "Assignment created successfully!", "assignment": assignment_data}), 201

    except Exception as e:
        return jsonify({"error": "Failed to create assignment"}), 500

@app.route('/api/assignments', methods=['GET'])
def get_assignments():
    return jsonify(list(assignments.values()))

@app.route('/api/submit', methods=['POST'])
def submit_assignment():
    try:
        file = request.files.get('file')
        assignment_id = request.form.get('assignmentId')
        student_id = request.form.get('studentId')
        
        if not all([file, assignment_id, student_id]):
            return jsonify({"error": "Missing data"}), 400

        submission_id = f'sub_{len(submissions) + 1}'
        filename = f"submission_{assignment_id}_{student_id}_{file.filename}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)

        submission_data = {
            'id': submission_id,
            'assignmentId': assignment_id,
            'studentId': student_id,
            'file_url': f"/uploads/{filename}",
            'submittedAt': datetime.now().isoformat(),
            'is_graded': False
        }
        
        submissions[submission_id] = submission_data
        return jsonify({"message": "Submission successful!", "submission": submission_data}), 201

    except Exception as e:
        return jsonify({"error": "Failed to submit assignment"}), 500

@app.route('/api/submissions/<string:assignment_id>', methods=['GET'])
def get_submissions_for_assignment(assignment_id):
    assignment_submissions = [s for s in submissions.values() if s['assignmentId'] == assignment_id]
    
    # Enrich submissions with student names (mocked)
    for sub in assignment_submissions:
        sub['studentName'] = f"Student {sub['studentId'].replace('S', '')}"

    return jsonify(assignment_submissions)

@app.route('/uploads/<path:filename>')
def download_file(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

if __name__ == '__main__':
    app.run(port=5000, debug=True)