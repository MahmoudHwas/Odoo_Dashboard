# _*_ coding: utf-8  _*_

from odoo.http import request, route, Controller

class ProjectDashboard(Controller):
    @route("/get/project/data", auth='user', type="json")
    def fetch_project_data(self):

        project_object = request.env['project.project'].search([])

        data_dct = {
            'projects_count' : len(project_object),
            'project_ids' : project_object.mapped('id')
        }

        return data_dct