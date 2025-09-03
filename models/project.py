# _*_ coding: utf-8  _*_

import calendar
from datetime import datetime

from dateutil.relativedelta import relativedelta
from odoo import fields, api,models


class ProjectProject(models.Model):
    _inherit = "project.project"

    @api.model
    def get_project_hours_pie(self, **kwargs):

        analytic_project = self.env["account.analytic.line"]
        projects = analytic_project.read_group(
            domain=[],
            fields= ['project_id', 'unit_amount:sum'],
            groupby=['project_id']

        )
        project_with_hours = {
            project['project_id'][1]: project['unit_amount']
            for project in projects if project['project_id']
        }
        names = [project_name for project_name in project_with_hours]
        counts = [project_with_hours[project_name]  for project_name in project_with_hours]
        return [names, counts]

    @api.model
    def get_project_count_per_employee(self, **kwargs):
        lst = [
            [10,20,30],
            ['Ahmed', 'Ali', 'Sayed']
        ]

        return lst


