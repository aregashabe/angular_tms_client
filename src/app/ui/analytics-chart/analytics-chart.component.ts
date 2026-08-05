import { Component, computed, input } from '@angular/core';
import { Enrollment } from '../../models/enrollment.model';

@Component({
  selector: 'tms-analytics-chart',
  standalone: true,
  template: `
    <div class="chart-container">
      <h3>Enrollment Analytics</h3>

      <div class="chart-bars">
        <div
          class="bar approved"
          [style.height.px]="approvedHeight()">
          <span>Approved</span>
        </div>

        <div
          class="bar pending"
          [style.height.px]="pendingHeight()">
          <span>Pending</span>
        </div>

        <div
          class="bar rejected"
          [style.height.px]="rejectedHeight()">
          <span>Rejected</span>
        </div>
      </div>

      <p class="chart-summary">
        Total records: {{ data().length }}
      </p>
    </div>
  `,
  styleUrls: ['./analytics-chart.component.scss']
})
export class AnalyticsChartComponent {

  data = input.required<Enrollment[]>();

  // Approved
  approvedHeight = computed(() => {
    const count = this.data().filter(
      e => e.status === 'Approved'
    ).length;

    return Math.max(20, count * 30);
  });

  // Pending
  pendingHeight = computed(() => {
    const count = this.data().filter(
      e => e.status === 'Pending'
    ).length;

    return Math.max(20, count * 30);
  });

  // Rejected
  rejectedHeight = computed(() => {
    const count = this.data().filter(
      e => e.status === 'Rejected'
    ).length;

    return Math.max(20, count * 30);
  });

}