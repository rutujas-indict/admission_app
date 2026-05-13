# Copyright (c) 2026, Rutuja Suryawanshi and contributors
# For license information, please see license.txt
import frappe
def execute(filters=None):
	colums = [
		{
			"label": "Student Name",
			"fieldname":"student_name",
			"fieldtype":"Data",
			"width":200
		},
		{
			"label": "Course",
			"fieldname":"course",
			"fieldtype":"Data",
			"width":150
		},
		{
			"label": " Admission Date",
			"fieldname":"admission_date",
			"fieldtype":"Date",
			"width":120
		},
		{
			"label": "Gender",
			"fieldname":"gender",
			"fieldtype":"Data",
			"width":100
		}

	]
	data = frappe.db.sql("""SELECT student_name,course,gender,admission_date FROM 'tabAdmission_Form` ORDER BY creation DESC""",as_dict=1)
	return colums,data
