TokenTrim — Product Metrics

1. North Star Metric

Weekly successful cost analyses: the number of workload analyses completed successfully each week.

This metric represents users reaching the product's main goal: understanding their estimated LLM spending.

A successful analysis should contain valid workload inputs and a completed cost calculation. Because the current catalog uses illustrative prices, successful calculation does not guarantee real-world pricing accuracy.

2. Input Metrics

Metric 1: Workload Completion Rate

Percentage of users who start entering a workload and successfully generate a cost estimate.

This helps identify confusing forms and usability problems.

Metric 2: Repeat Usage Rate

Percentage of users who return and perform another analysis during a defined period.

Repeat usage can indicate that the tool provides continuing value.

Metric 3: Optimization Opportunity Rate

Percentage of completed analyses that identify a potential cost reduction.

This metric must be interpreted carefully. Potential savings are not verified savings until prices and workload assumptions are validated.

3. Instrumentation Plan

The current prototype does not have production analytics instrumentation.

A future implementation could track:

- Analysis started.
- Workload input completed.
- Cost analysis generated.
- Alternative model comparison displayed.
- User feedback submitted.
- Lead form completed, if implemented.

Collect only the data necessary for product improvement. Do not include email addresses, company details, or sensitive user inputs in general analytics events.

4. Data Quality

Events should use consistent names and timestamps. Duplicate submissions should be handled appropriately. Metrics should be calculated over clearly defined periods and compared with the same definitions.

Usage data should be interpreted alongside user feedback because a high number of generated reports does not necessarily mean users trust the estimates.

5. Initial Success Criteria

During an initial test period, measure whether users can complete an analysis without assistance, understand the result, and explain the assumptions behind the estimated savings.

Set numerical targets after observing baseline usage instead of presenting unsupported targets as established results.

6. Pivot Trigger

If users repeatedly abandon the workload form or report that the estimates are difficult to trust, prioritize simplifying the input experience and verifying model pricing before adding more advanced features.

If users complete reports but rarely return, interview them to understand whether they need recurring monitoring, downloadable reports, team sharing, or a different workflow.

7. Current Limitations

Production analytics, event tracking, and a validated baseline have not yet been implemented. The metrics above are a measurement plan, not claims about current user activity.