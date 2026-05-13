// Copyright (c) 2026, Rutuja Suryawanshi and contributors
// For license information, please see license.txt

frappe.ui.form.on("Admission_Form", {

	validate(frm) {

		// Admission ID
		frm.set_value('admission_id', frm.doc.name);

		// Full Name
		frm.set_value(
			'student_name',
			(frm.doc.first_name + " " +
			frm.doc.middle_name + " " +
			frm.doc.last_name)
			.replace(/\s+/g, ' ')
			.trim()
		);

		// Future Birth Date Validation
		let today = frappe.datetime.get_today();

		if (frm.doc.date_of_birth > today) {
			frappe.throw("Birth Date Cannot be Future Date");
		}

		// Age Validation
		let age = new Date().getFullYear() -
				  new Date(frm.doc.date_of_birth).getFullYear();

		if (age < 16) {
			frappe.throw("❗ Age Must be 16 or Greater ❗");
		}

		// Email Validation
		if (
			!frm.doc.student_email.includes("@") ||
			!frm.doc.student_email.includes(".")
		) {
			frappe.throw("Enter Valid Email");
		}

		// Duplicate Document Validation
		let docs = [];

		frm.doc.documents.forEach(row => {

			if (docs.includes(row.document_name)) {
				frappe.throw("Duplicate Document Not Allowed ");
			}

			docs.push(row.document_name);

		});

	}

});