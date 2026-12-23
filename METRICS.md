# Product Metrics

## 1. North Star Metric

**Monthly Optimized AI Spend Evaluated**

This metric represents the total estimated monthly AI spending evaluated by TokenWise through workload cost comparisons.

It is useful because TokenWise aims to help developers and businesses understand their AI spending and identify possible cost-saving opportunities.

This is an estimate based on user-provided workload information, not verified real-world savings.

## 2. Input Metrics

### Metric 1: Workloads Analyzed
Number of workloads submitted for cost analysis.

Why it matters: It measures how often users explore AI cost optimization.

### Metric 2: Result-to-Lead Conversion Rate
Percentage of users who submit their email after viewing cost results.

Why it matters: It indicates whether users find the report valuable enough to continue engaging.

### Metric 3: Optimization Opportunity
Estimated monthly savings identified across analyzed workloads.

Why it matters: It helps understand the potential financial value users discover through TokenWise.

## 3. Instrumentation

The following events should be tracked:

- `workload_created`
- `ai_workload_generated`
- `cost_calculation_completed`
- `recommendation_viewed`
- `lead_submitted`
- `report_shared`

Each event should include a timestamp and relevant non-sensitive identifiers.

Email addresses and other personal information should not be included in public analytics events.

## 4. Measurement Approach

Initially, metrics can be tracked using backend database records and application events.

The dashboard should help measure:

- Number of users analyzing workloads.
- Number of workloads analyzed.
- Estimated current and optimized spending.
- Number of users viewing recommendations.
- Number of leads submitted.
- Percentage of users converting from results to leads.

These metrics are proposed for the product. They should not be presented as actual usage statistics until instrumentation is implemented and real data is collected.

## 5. Pivot Threshold

If fewer than 10% of users who view cost results submit their email after the first 100 completed result views, investigate the reasons.

Possible improvements include:

- Making savings explanations clearer.
- Improving recommendation transparency.
- Adding more pricing and quality information.
- Making report sharing easier.

The goal is to improve user trust and usefulness rather than simply increase email collection.