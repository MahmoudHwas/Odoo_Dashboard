{
    "name": "Odoo Dashboard Project",
    "author": "Mahmoud Hawas",
    "category": "Project",
    "version": "17.0.1.0.0",
    "summary": "Detailed Project Dashboard",
    "description": """
        In this dashboard, the user can get detailed information about:
        - Project
        - Task
        - Employee
        - Hours Recorded
        - Total Margin
        - Total Sale Orders
    """,
    "depends": [
        "sale_management",
        "project",
        "sale_timesheet"
    ],
    "data": [
        "views/views.xml"
    ],
    "assets": {
        "web.assets_backend": [
            "https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js",
            "odoo_dashboard/static/src/css/dashboard.css",
            "odoo_dashboard/static/src/js/helper.js",
            "odoo_dashboard/static/src/js/dashboard.js",
            "odoo_dashboard/static/src/xml/dashboard.xml",
        ],
    },
    "application": True,
    "installable": True,
    "auto_install": False,
}
