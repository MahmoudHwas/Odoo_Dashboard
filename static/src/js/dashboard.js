/** @odoo-module **/

import { Component,onWillStart,onMounted, useState, useRef } from "@odoo/owl";
import { registry } from "@web/core/registry";
import {jsonrpc} from "@web/core/network/rpc_service";
import {useService} from "@web/core/utils/hooks";
export class ProjectDashboard extends Component {

setup() {
this.project_hours_ref = useRef('project_hours_ref')
this.project_count_per_emp = useRef('project_count_per_emp')
this.action = useService("action")
this.project_state = useState({

projects_count: 0,
project_ids: []

});
onWillStart(this.onWillStart)
onMounted(this.onMounted)


};
async onMounted() {
   await this.render_projects_hours();
   await this.render_projects_employee();

};
async onWillStart() {
await this.fetchDataProject();

};
fetchDataProject() {
    var self = this;
    jsonrpc("/get/project/data", {}).then(function(data_result) {
        self.project_state.projects_count = data_result.projects_count;
        self.project_state.project_ids = data_result.project_ids

    })
}
async render_projects_employee() {
    const result_data = await this.fetchProjectEmployeeData();
    const $project_by_emp = $(this.project_count_per_emp.el);
    const bar_data = this.prepareChartData(result_data);
    var options_data = {};
    this.createChart($project_by_emp, "bar", bar_data)
}

fetchProjectEmployeeData() {
 return jsonrpc("web/dataset/call_kw/project.project/get_project_count_per_employee", {
    model: "project.project",
    method: "get_project_count_per_employee",
    args: [],
    kwargs: {}
    });
}
async render_projects_hours(){
        const result_data = await this.fetchProjectHoursData();
        const chartData = this.prepareChartData(result_data);
        const $el = $(this.project_hours_ref.el);
        this.createChart($el,'doughnut',chartData)
}

fetchProjectHoursData() {
    return jsonrpc("web/dataset/call_kw/project.project/get_project_hours_pie", {
    model: "project.project",
    method: "get_project_hours_pie",
    args: [],
    kwargs: {}
    });
}

prepareChartData(result_data) {
const labels = result_data[0];
const data = result_data[1];
const colors = generateDynamicColors(labels.length)
return {
labels: labels,
datasets: [
{
label: "Count",
data: data,
backgroundColor:colors,
borderColor:colors.map(color => color.replace('50%','40%')),
borderWidth: 3,
}
]

}

}

createChart(element, type, data) {
new Chart(element, {
    type: type,
    data: data
})
}
//render_projects_hours() {
//    var self = this
//    var ctx = document.querySelector('.project_hours');
//
//    jsonrpc("web/dataset/call_kw/project.project/get_project_hours_pie", {
//    model: "project.project",
//    method: "get_project_hours_pie",
//    args: [],
//    kwargs: {}
//    }).then(function(result_data) {
//        var data = {
//      labels: result_data[0],
//      datasets: [{
//        label: 'Dataset',
//        data: result_data[1],
//        backgroundColor: [
//          'rgb(255, 99, 132)',
//          'rgb(54, 162, 235)',
//          'rgb(255, 205, 86)'
//        ],
//        hoverOffset: 4
//      }]
//};
// new Chart(ctx, {
//        type: "doughnut",
//        data: data
//    });
//
//    })
//
//
//
//}
_onClickProjects() {
    var project_ids = this.project_state.project_ids;
    var options = {}

       this.action.doAction({
        name: ('Projects'),
        type: 'ir.actions.act_window',
        res_model: "project.project",
        view_model: "form",
        views: [[false,'list'], [false,'form']],
        domain: [['id', 'in', project_ids]],
        context: {
            create:false
        },
        target: 'current'
       },options)

}

}

ProjectDashboard.template = "ProjectDashBoardMain";

registry.category("actions").add("project_dashboard_main", ProjectDashboard);
