
# Base-tenant

# CUSTOM FIELDS – USER GUIDE 

**Document Version:** 1.0

**Module:** Custom Field

**Application:** Base-tenant

**Last Updated:** 14.12.2026

**Document Status:**

---

## Document Control

| Field | Details |
|---|---|
| Document Name | Custom Field User Guide & Manual |
| Module Name | Custom Field |
| Version | 1.0 |
| Created Date | 14.12.2026 |
| Last Updated |  |

---

## Table of Contents

---


## 1. Introduction

The Custom Field module in the Base-tenant SaaS application provides the flexibility to configure additional fields based on the business requirements of different organizations and application modules.

Within the same application, different modules may need to collect different types of information. For example, the Order module may require customer and delivery details, while a Project Management module may require project codes, project dates, and project manager information. Similarly, different organizations may have their own requirements for collecting and managing information.

The standard fields available in an application module may not always cover all these requirements. Custom Fields provide a flexible way to define and configure additional fields for supported modules without requiring every field to be individually hardcoded.

Users can configure field names, select appropriate field types, define mandatory settings, control field visibility, and configure selectable options where applicable.

The configured fields can be displayed dynamically in their respective supported modules. This allows different modules to maintain their own field configurations while using a reusable Custom Field framework within the same application.

This approach helps improve application flexibility, reusability, and adaptability to changing business requirements.

### 1.1 Purpose

The purpose of the Custom Field module is to provide a flexible and reusable way to configure additional fields based on the requirements of different organizations and application modules within the Base-tenant SaaS application.

This module help users to:

- **Support Different Module Requirements:** Configure different sets of additional fields for modules such as Orders and other supported application modules.
- **Collect Business-Specific Information:** Add fields that are not available in the standard application forms.
- **Configure Field Properties:** Define field names, field types, mandatory settings, visibility, and selectable options where applicable.
- **Reduce Individual Field Development:** Configure additional fields without requiring a separate development process for every field.
- **Display Fields Dynamically:** Make configured fields available in the relevant supported module forms.
- **Improve Reusability:** Use the Custom Field framework across supported modules while maintaining separate field configurations for each module.

Overall, the purpose of this module is to make the application more adaptable to changing business requirements by allowing additional fields to be configured and displayed dynamically.

### 1.2 Intended Audience

This document is intended for users who are responsible for configuring, managing, or using custom fields in the Base-tenant application.

### 1.3 Scope

This document covers the available functionalities and user workflows of the Custom Field module.

The scope includes:

- Accessing the Custom Field module.
- Understanding the Custom Field interface.
- Creating and configuring additional fields.
- Selecting supported field types.
- Configuring field properties.
- Setting required and visibility options.
- Configuring dropdown options where applicable.
- Understanding field validation.
- Viewing configured fields in supported application modules.
- Managing and using custom fields.
- Troubleshooting common issues.


## 2. Module Overview

### 2.1 Introduction to the Custom Field Framework

The Custom Field framework in the Base-tenant application provides a configurable approach to defining and displaying additional fields within supported application modules.

In a traditional form-based application, each field is generally defined individually within the application's user interface. If an organization requires a new field, changes to the field properties, or modifications to the form arrangement, development changes may be necessary.

The Custom Field framework reduces this dependency by separating field configuration from the individual form implementation.

Instead of manually defining every additional field within a module's form, the application uses configuration information to determine:

- What fields should be displayed.
- What label should be displayed for each field.
- What type of input component should be used.
- Whether the field is mandatory.
- Whether the field should be visible.
- What options should be available for selection.
- How the fields should be arranged within the form.
- How the entered values should be maintained.

These configurations are used by the application to generate the required fields dynamically in supported modules.

This approach allows authorized users to modify field definitions and available configuration properties through the Custom Field interface without individually hardcoding every additional field in the module.


### 2.2 Purpose of the Framework

The primary purpose of the Custom Field framework is to provide a flexible and reusable mechanism for configuring and displaying fields across supported application modules.

In a SaaS application, different modules perform different business operations. Therefore, each module requires its own set of fields, input types, validation rules, and form layouts.

For example, an Order Management module may require order-related information, whereas a Project Management module may require project details, timelines, budgets, and resource information.

When a new module or business functionality is introduced into an existing application, its form may require additional fields and different input components.

Traditionally, developers may need to define each field, its properties, input component, validation, and placement individually within the module's code.

The Custom Field framework provides a configuration-driven approach to reduce this dependency.

Instead of individually hardcoding every field and its display structure, the application can use field configurations to determine:

- Which fields belong to a particular module.
- What field labels should be displayed.
- Which input component should be used.
- What properties should be applied to each field.
- Whether a field is mandatory or optional.
- Whether a field should be visible.
- What selectable options should be available.
- How fields should be arranged within the form.
- How entered values should be captured and updated.

A reusable dynamic rendering mechanism can then interpret the available configuration and display the appropriate fields and supported input components.

This approach makes the framework useful not only when different organizations have different requirements, but also when different modules within the same application require different field structures.

**Example – Different Module Requirements**

Consider a SaaS application containing the following modules:

**1. Order Module**

Required fields:
- Customer type
- Account Name
- Account ID
- Title
- First name
- Last name
- Email ID
- Phone Number
- Telephone Number
- Lead ID
- Order Status
- Number of Sites
- Order due date
- Category
- Description
- Notes
- Attachment
- Order type
- Owner

**2. Oppertunities Module**

Required fields:
- Customer type
- Oppertunity name
- Account Name
- Number of Sites
- Lead ID
- Oppertunity type
- Contract type
- Status
- Account ID
- Description
- Estimated value
- Close date
- Owner

**3. Accounts Module**

Required fields:
- Customer type
- Account name
- Status
- Account Owner
- Description
- Number of sites
- Title
- First name
- Last name
- Type
- Email
- Telephone number
- Cell number

**4. Lead Module**

Required fields:
- Customer type
- Account name
- Status
- Lead type
- Lead Source
- Description
- Number of sites
- Lead owner
- choose contact
- Title
- First name
- Last name
- Type
- Email
- Telephone number
- Cell number


Each module has a different set of business requirements and therefore needs different field definitions and input components.

Using a configuration-driven approach, the framework can identify the relevant field configuration for the module and generate the corresponding form elements.

For example:
- A date field can be displayed using a date input component.
- A dropdown field can be displayed using a selection component.
- A number field can be displayed using a numerical input.
- A checkbox field can be displayed using a checkbox component.
- A text area can be displayed for longer descriptions.

The same reusable rendering mechanism can support these different forms, provided that the required field types and module integrations are supported.

**Expected Outcome**

The framework reduces the need to individually hardcode every additional field and its display structure. It provides a reusable approach for configuring and rendering different field structures across supported modules.

### 2.3 Framework Flexibility and Reusability

The Custom Field framework is designed around the separation of field configuration and field rendering.

This means that the field definition is maintained separately from the component responsible for displaying the field.

When a module requires a particular form structure, the application can provide the relevant configuration to the reusable dynamic field component.

The component interprets the configuration and displays the appropriate input elements.

This provides three important capabilities:

**1. Module-Specific Configuration**

Different modules can use different field definitions according to their business requirements.

**2. Reusable Rendering Components**

A common dynamic rendering component can display multiple supported field types without requiring a separate rendering implementation for every configured field.

**3. Extensibility**

When additional modules or business requirements are introduced, the configuration-driven approach can reduce repeated development work, provided that the new module is integrated with the framework and its required field types and behaviours are supported.

### 2.3 Field Configuration

The Field Configuration page is available under **Settings → Fields**. It allows administrators to create and manage the structure of different application modules by configuring tabs, sections, and individual fields.

The configuration is organized into three levels:

- **Tabs:** Divide the module form into different categories of information.
- **Sections:** Group related fields within a tab.
- **Fields:** Represent individual input elements used to collect information.

For example, the Order module contains tabs such as Order Information, Site Details, Product Details, and Billing Details. Each tab can contain multiple sections, and each section can contain multiple fields.

#### 2.3.1 Tab Configuration

Tabs are used to divide the information in a module into separate categories.

For example, the module configuration can contain the following tabs:

**General Information**

Contains general information and contact-related sections.

**Site Info**

Contains site-related fields such as:

| Field Name | Input Type | Purpose |
|---|---|---|
| Site Name | Lookup | Allows users to select or identify a site. |
| Site Address | Site Address | Captures the address information associated with the site. |
| Description | Textarea | Allows users to enter additional information about the site. |
| Trigger Remap | Header | Represents a configured header or section-level element related to remapping. |

**Product Details**

Contains product-related information.

| Field Name | Input Type | Purpose |
|---|---|---|
| Products | Pricing Table | Displays or manages product and pricing information. |

The tabs help organize information so that users can enter and manage related details in the appropriate area of the module.

#### 2.3.2 Section Configuration

Sections are containers used to group related fields within a tab.

For example, the General Information tab can contain the following sections:

- Customer Type
- General Info
- Contact Details

Administrators can create new sections or edit existing sections using the available section configuration options.

When an administrator selects the Edit Section option, the Edit Section interface provides two tabs:

1. Configuration
2. Custom Logic

##### A. Configuration Tab

The Configuration tab controls the layout, column names, and display behaviour of the selected section.

The following details are based on the existing General Info section configuration.

| Field / Property | Configured Value | Purpose |
|---|---|---|
| Select Section Layout | Two Column | Determines how the fields are arranged within the section. |
| Column Name 1 - English | General Info | Defines the English name of the first column or section heading. |
| Column Name 1 - French | Informations générales | Defines the French translation of the column name. |
| Column Name 1 - Spanish | Empty | Defines the Spanish translation of the column name. This is currently marked as required. |
| Data Layout | Single Section | Determines how the section's data is organized. |
| Show as Expandable Section | Unchecked | Controls whether the section can be expanded or collapsed. |
| Use Single Header for Both Columns | Checked | Uses one common header for both columns instead of separate headers. |

**Explanation of Section Configuration Properties**

- **Select Section Layout:** Determines the number and arrangement of columns used to display fields. For example, Two Column arranges fields into two columns.
- **Column Name:** Defines the heading displayed for a column. Separate language values allow the heading to be displayed in supported languages.
- **Data Layout:** Determines how the section's data is structured within the configured layout.
- **Show as Expandable Section:** When enabled, allows users to expand or collapse the section to show or hide its contents.
- **Use Single Header for Both Columns:** When enabled, both columns share a common section header.

##### B. Custom Logic Tab

The Custom Logic tab provides a code editor for configuring additional logic associated with the selected section.

Administrators can use this area to define custom data-handling or mapping behaviour for the section.

The exact behaviour depends on the JavaScript logic configured in the editor.

#### 2.3.3 Field Configuration

Fields are individual input elements placed inside sections. They allow users to enter, select, or view information in the application form.

Administrators can add new fields or edit existing fields within a section.

For example, the Customer Type section contains a Customer Type field with the Radio Select input type.

When an administrator selects the Edit Field option, the Edit Field interface provides four tabs:

1. Configuration
2. Visibility Rule
3. Field Validation
4. Custom Logic

Each tab controls a different aspect of the selected field.

##### A. Configuration Tab

The Configuration tab defines the basic properties and input behaviour of an individual field.

The available properties include:

| Field / Property | Purpose |
|---|---|
| Field Name | Defines the internal name used to identify the field in the application. |
| Source - Landing Table (All) | Defines the field's source mapping for the general landing-table context. |
| Source - Landing Table (Organization) | Defines the field's source mapping for organization records. |
| Source - Landing Table (Individual) | Defines the field's source mapping for individual records. |
| Label Name - English | Defines the field label displayed in English. |
| Label Name - French | Defines the field label displayed in French. |
| Description | Provides additional information about the field. |
| Input Type | Determines which input component is used to display and collect the field value. |
| Select Label Position | Determines the position of the label in relation to the input options. |
| Mandatory | Determines whether users must provide a value before proceeding. |
| Hide Field | Controls whether the field is displayed in the form. |
| Hide Field in Create Mode | Controls whether the field is hidden specifically in Create mode. |
| Read Only | Determines whether users can modify the field value. |
| Tooltip Description | Provides additional explanatory information through a tooltip. |
| Input Value Preference | Determines how the field values are provided. |
| Values | Displays or defines the values associated with the selected input preference. |
| Enable Sort | Controls whether sorting is enabled for the configured values. |

**Input Value Preference**

The Input Value Preference determines how the field's values are supplied.

The available options include:

- **Enter Manually:** Allows values to be entered manually.
- **Choose from Picklist:** Allows users to select from predefined values.
- **Dynamic:** Uses dynamically supplied values based on the field configuration.

##### B. Visibility Rule Tab

The Visibility Rule tab allows administrators to define conditions that determine when a field should be displayed.

It includes the following configuration options:

- **Visibility Rule Toggle:** Enables or disables the visibility rule.
- **Field Name:** Identifies the field for which the rule is configured.
- **Input Type:** Displays the configured field input type.
- **Condition Logic:** Determines whether all or any of the configured conditions must match.
- **Condition Field:** Selects the field used to evaluate the condition.
- **Value:** Specifies the value against which the condition is evaluated.
- **Add Condition:** Allows additional conditions to be included.
- **Action:** Defines what happens when the configured conditions are satisfied, such as Show Field.

##### C. Field Validation Tab

The Field Validation tab allows administrators to configure conditions that determine whether the entered or selected field value is valid.

It includes the following options:

- **Field Validation Toggle:** Enables or disables field validation.
- **Field Name:** Identifies the field being validated.
- **Input Type:** Displays the field's input type.
- **Condition:** Defines the validation condition, such as Is Empty or Is Selected.
- **Value:** Specifies the value used in the validation condition, where applicable.
- **Add Condition:** Allows additional validation conditions to be configured.
- **Validation Message - English:** Defines the error message displayed in English when validation fails.
- **Validation Message - French:** Defines the corresponding error message in French.

##### D. Custom Logic Tab

The Custom Logic tab allows administrators to configure additional JavaScript-based logic for an individual field.

It contains:

- **Data Mapping Toggle:** Enables or disables the data mapping functionality.
- **Script / Code Editor:** Provides an editor to enter the JavaScript logic used for field-related data handling and mapping.

The configured logic can be used to transform, map, or synchronize field values with the relevant data structure, depending on the implementation.



### 2.4 How the Custom Field Framework Works

The Custom Field framework follows a configuration-driven process to create, configure, load, and display additional fields within supported application modules.

Instead of manually defining every field inside an individual module's form, the application uses the field configurations maintained through the Custom Field interface.

These configurations describe the field names, input types, mandatory settings, visibility properties, selectable options, and other applicable field behaviours.

When a supported module, such as the Order module, opens its Create or Edit form, the application retrieves the relevant field schema and prepares the corresponding data structure.

The reusable dynamic field component then uses the schema and data to generate the appropriate form fields.

The overall process can be understood through the following stages.

**Stage 1 – Field Definition**

The process begins when an authorized user opens the Custom Field configuration interface and identifies the additional information that needs to be collected by a particular application module.

The user defines the field by providing a field name and selecting an appropriate field type.

The field name identifies the purpose of the field, while the selected field type determines the kind of input component that will be used to collect information.

For example, an organization may want to collect a Contract Number when creating an order.

The administrator can define the field as follows:

| Property | Configuration |
|---|---|
| Field Name | Contract Number |
| Field Type | Input |

Other examples of field types include:

- Input: Allows users to enter text.
- Dropdown: Allows users to select a value from predefined options.
- Date: Allows users to select a date.
- Number: Allows users to enter numerical values.
- Checkbox: Allows users to select or deselect an option.
- Textarea: Allows users to enter longer descriptions.
- Lookup: Allows users to select or search for a related record.

The available field types determine the type of information that can be collected through the configured field.

At this stage, the field is defined within the Custom Field configuration interface. Its additional properties can be configured in the next stage.

**Stage 2 – Field Property Configuration**

After defining the field, the user configures the properties that determine how the field should behave and appear within the application.

The available configuration options depend on the selected field type and the properties supported by the Custom Field framework.

Common field properties include:

| Property | Purpose |
|---|---|
| Field Name | Identifies the field within the configuration. |
| Label Name | Defines the text displayed to users. |
| Input Type | Determines the type of input component. |
| Required | Specifies whether the field must contain a value. |
| Hide Field | Controls whether the field is hidden. |
| Read Only | Determines whether users can modify the field value. |
| Tooltip Description | Provides additional information about the field. |
| Options | Defines selectable values for supported selection fields. |

For example, the Contract Number field can be configured as follows:

| Property | Configuration |
|---|---|
| Field Name | Contract Number |
| Field Type | Input |
| Required | Enabled |
| Hide Field | Disabled |
| Read Only | Disabled |

If the selected field type supports additional settings, those settings can also be configured.

For example, a dropdown field may require a list of selectable options.

Consider a Contract Type field with the following options:

- New Contract
- Renewal
- Extension

When the field is displayed in the form, users can select one of the configured values instead of entering arbitrary text.

The field configuration interface may also provide additional tabs for configuring visibility rules, field validation, and custom logic.

These settings help control when a field is displayed, what conditions apply to its value, and how additional field-specific behaviour is handled.

The completed configuration defines how the field should be presented and used when it is loaded by the supported module.

**Stage 3 – Configuration Storage**

After the field properties have been configured, the field definition is maintained as configuration information that can be retrieved by the relevant supported application module.

The configuration contains the information required to identify the field and determine its display properties and behaviour.

These field definitions are organized within the relevant schema structure.

For example, a simplified configuration for the Contract Number field may look like this:

```js
const schemaPayload = {
    generalInfo: {
        contractNumber: {
            fieldName: "Contract Number",
            displayType: "input",
            required: true,
            show: true,
            others: {
                isVisible: true
            }
        }
    }
};
```

In this example:

- `schemaPayload` represents the field configuration structure.
- `generalInfo` identifies the section containing the field.
- `contractNumber` identifies the configured field.
- `fieldName` contains the field label.
- `displayType` specifies the input component.
- `required` indicates whether the field is mandatory.
- `show` indicates whether the field is enabled for display.
- `others.isVisible` provides an additional visibility condition.

The configuration describes the structure and behaviour of the field. It does not represent the actual information entered by the user.

For example, the field configuration may define a Contract Number as a mandatory input field, while the actual contract number, such as `CN-2026-001`, is maintained separately as form data.

This separation allows the application to retrieve field definitions independently of the values entered into the form.

**Stage 4 – Schema Loading**

When a supported module loads its Create or Edit form, the application must retrieve the relevant field schema before generating the dynamic fields.

In the Order module, the `getSchema()` method coordinates this process.

The method retrieves the schema from the available application source, assigns it to the component's `schemaPayload` property, and prepares the information required for form generation.

A simplified example of this process is shown below:

```js
async getSchema() {
    let schema = await this.loadSchemaFromStoreOrAPI();

    this.schemaPayload = JSON.parse(
        JSON.stringify(schema)
    );

    this.duplicateSchema = JSON.parse(
        JSON.stringify(this.schemaPayload)
    );

    const transformedObject =
        await this.generateSkeletonAndDefaults();

    if (!this.$route.params.orderId) {
        this.orderData = cloneDeep(transformedObject);
        this.initialOrderData = cloneDeep(transformedObject);
    }

    this.generateTabsLayoutsAndValidation();
}
```

The main operations performed in this process are:

1. **Retrieve the Schema:** `loadSchemaFromStoreOrAPI()` retrieves the relevant configuration from the Vuex store or API.
2. **Assign the Schema:** The retrieved configuration is assigned to `schemaPayload`, making the field definitions available to the module.
3. **Create a Separate Copy:** `duplicateSchema` maintains a separate copy of the schema for the component's processing.
4. **Prepare Initial Data:** `generateSkeletonAndDefaults()` prepares the initial data structure corresponding to the configured fields.
5. **Initialize New Order Data:** When creating a new order, the generated data is assigned to `orderData` and `initialOrderData`.
6. **Prepare the Form:** `generateTabsLayoutsAndValidation()` prepares the information required for the form layout and validation.

The application therefore loads the field definitions and prepares the required form information before displaying the dynamic fields.

**Stage 5 – Initial Data Preparation**

The schema defines which fields are available and how they should be displayed. However, the application also needs a corresponding data structure to store the values entered by users.

For this reason, the framework prepares an initial data structure based on the configured fields.

The `generateSkeletonAndDefaults()` method generates this structure using `getSchemaDetails()`.

A simplified example is shown below:

```js
getSchemaDetails(schema) {
    const dataPayload = {};

    for (const section in schema) {
        dataPayload[section] = {};

        for (const key in schema[section]) {
            const field = schema[section][key];

            if (field.displayType === "number") {
                dataPayload[section][key] = 0;
            } else if (field.displayType === "checkbox") {
                dataPayload[section][key] = false;
            } else {
                dataPayload[section][key] = "";
            }
        }
    }

    return {
        dataPayload
    };
}
```

The method processes the schema section by section and creates a corresponding data property for each configured field.

The initial values are assigned according to the field type in this simplified example.

For example:

- Number fields are initialized with `0`.
- Checkbox fields are initialized with `false`.
- Other fields are initialized with an empty string.

The actual application also contains additional field-specific handling, including special processing for site addresses, tables, pricing tables, and configured default values.

For example, if the schema contains Contract Number and Contract Type fields, the initial data structure may look like this:

```js
const orderData = {
    generalInfo: {
        contractNumber: "",
        contractType: ""
    }
};
```

Here, the data structure follows the same section and field organization as the schema.

The field definitions are maintained in `schemaPayload`, while the corresponding initial values are maintained in `orderData`.

This preparation ensures that the dynamic field component has both the configuration and the corresponding data required to generate the form.

**Stage 6 – Dynamic Form Rendering**

After the schema and initial data have been prepared, the application passes them to the reusable component called `dynamicFieldsComponent.vue`.

This component is responsible for generating the appropriate form fields based on the supplied configuration.

Instead of writing separate input elements for every configured field inside the Order form, the application uses the field definitions to determine which input components need to be displayed.

For example:

```vue
<dynamicFieldsComponent
    :view-mode="'createAndEditView'"
    :schema-payload="schemaPayload"
    :data-payload="orderData"
    :schema-filter="section.layout.columns[0].value"
    :layout="'2-column'"
    :module="{ name: 'order', code: 'order' }"
    @updated-payload="handleDataUpdate"
/>
```

The properties passed to the component have the following purposes:

| Property | Purpose |
|---|---|
| `schemaPayload` | Provides the field definitions and configurations. |
| `dataPayload` | Provides the current form data. |
| `schemaFilter` | Identifies the section of the schema to be displayed. |
| `viewMode` | Specifies the form's viewing mode. |
| `layout` | Specifies how the fields should be arranged. |
| `module` | Identifies the application module using the component. |
| `updated-payload` | Receives updated data emitted by the dynamic field component. |

Inside the dynamic field component, the application accesses the fields belonging to the selected schema section and checks their configuration before rendering them.

For example, the rendering logic uses conditions such as:

```vue
<div
    v-if="
        field.show &&
        field?.others?.isVisible &&
        field.displayType === 'input'
    "
>
    <label>{{ field.fieldName }}</label>
    <input type="text" />
</div>
```

The important parts of this condition are:

1. `field.show` checks whether the field is enabled for display.
2. `field.others.isVisible` checks the additional visibility condition.
3. `field.displayType` identifies the type of input component that should be rendered.

The actual application supports multiple field types, including input, dropdown, date, number, checkbox, radio, lookup, textarea, and other specialized components.

For example:

| Display Type | Corresponding UI Component |
|---|---|
| Input | Text input |
| Dropdown | `hlx-select` |
| Lookup | `lookupComponent` |
| Date | Date input component |
| Textarea | Text area component |

The dynamic field component uses the configuration to select the appropriate rendering branch and display the field.

As a result, the fields configured through the Custom Field interface can appear in the relevant supported module form without individually defining each field in the module's page template.

**Stage 7 – User Data Entry**

Once the dynamic fields have been rendered, users can enter information or select values in the displayed form fields.

Each field is connected to its corresponding property in the form data structure.

For example, consider the following initial data:

```js
const orderData = {
    generalInfo: {
        contractNumber: "",
        contractType: ""
    }
};
```

When the user enters a Contract Number and selects a Contract Type, the corresponding data properties are updated.

The resulting data may look like this:

```js
const orderData = {
    generalInfo: {
        contractNumber: "CN-2026-001",
        contractType: "New Contract"
    }
};
```

In this example:

- The Contract Number value is stored in `generalInfo.contractNumber`.
- The selected Contract Type is stored in `generalInfo.contractType`.

The dynamic field component manages the field-level interaction and communicates updated information to its parent component through the `updated-payload` event.

The parent component can receive this information through an event handler, such as `handleDataUpdate`.

This establishes communication between the reusable dynamic field component and the module's main form.

The dynamic component handles the field display and its updates, while the parent module maintains the overall form data.

**Stage 8 – Validation and Form Submission**

Before the form can be submitted, the configured field properties and applicable validation rules are used during form processing.

The Custom Field framework supports configuration of properties such as mandatory settings and field validation rules.

For example, if the Contract Number field is configured as mandatory, the user must provide an acceptable value before the relevant form operation can be completed.

Field validation may also include additional conditions and validation messages configured for the field.

The validation process helps ensure that the information entered into the form satisfies the applicable requirements.

After the required validation and form-processing steps are completed, the final form data is handled by the supported module's normal submission process.

For example, when a user creates an order, the Order module handles the submission of the order information, including the values collected through the dynamically generated fields.

The Custom Field framework provides the configured fields and their corresponding values to the module, while the module remains responsible for its normal form submission process.

**Overall Process Flow**

The complete process can be summarized as follows:

1. An authorized user defines a field through the Custom Field interface.
2. The user configures its properties, such as input type, mandatory settings, and visibility.
3. The configured field definition is maintained as schema information.
4. The supported module retrieves the relevant schema when its form loads.
5. The application prepares the initial data structure for the configured fields.
6. The reusable dynamic field component generates the appropriate form fields.
7. Users enter information, and the component communicates the updated data to the parent form.
8. The applicable validation and normal module submission processes handle the final form data.

This process allows the Custom Field framework to provide reusable, configuration-based field generation across supported application modules.

It also separates the responsibility of defining and configuring fields from the responsibility of collecting and processing the information entered by users.


### 2.5 Configuration-Driven Architecture

Configuration-Driven Architecture is an application design approach in which the structure and behaviour of form fields are controlled by configuration settings rather than defining every field individually in the application code.

To understand this approach, it is useful to compare **Non-Configuration-Driven Architecture** with **Configuration-Driven Architecture**.

#### A. Non-Configuration-Driven Architecture

In a Non-Configuration-Driven Architecture, form fields are defined directly in the application code. Developers manually create each field, specify its input type, configure its properties, and decide where it should appear in the form.

For example, consider an Order form that requires the following fields:

- Contract Number
- Contract Type
- Contract Date

In this approach, developers need to write the code for each field separately.

**Example:**

```vue
<template>
    <div>
        <label>Contract Number</label>
        <input
            type="text"
            v-model="contractNumber"
        />

        <label>Contract Type</label>
        <select v-model="contractType">
            <option>New Contract</option>
            <option>Renewal</option>
        </select>

        <label>Contract Date</label>
        <input
            type="date"
            v-model="contractDate"
        />
    </div>
</template>

<script>
export default {
    data() {
        return {
            contractNumber: "",
            contractType: "",
            contractDate: ""
        };
    }
};
</script>
```

**How it works:**

1. Developers define each field directly in the Vue component.
2. The input type is specified in the template.
3. The field values are maintained through component data.
4. If a new field needs to be added, developers must modify the application code.
5. If the field structure or behaviour changes, the corresponding code must also be updated.

**Limitations:**

- Adding or modifying fields requires code changes.
- Different modules may require separate implementations of similar fields.
- Maintaining multiple forms with similar field structures can increase development effort.
- Field configurations are not independently managed through a configuration interface.

#### B. Configuration-Driven Architecture

In a Configuration-Driven Architecture, field definitions and their properties are maintained as configuration information. Instead of individually writing code for every field, the application reads these configurations and dynamically generates the required form fields.

In the Custom Field framework, administrators or authorized users can configure fields through the Custom Field interface by specifying properties such as:

- Field Name
- Field Type
- Mandatory Settings
- Field Visibility
- Read-Only Settings
- Selectable Options
- Field Validation Rules

For example, an administrator can configure the following fields for the Order module:

| Field Name | Field Type | Mandatory |
|---|---|---|
| Contract Number | Input | Yes |
| Contract Type | Dropdown | Yes |
| Contract Date | Date | No |

These definitions are maintained in the schema. When the Create Order form is opened, the application reads the schema and uses the reusable dynamic field component to generate the corresponding fields.

**Simplified schema example:**

```js
const schema = {
    generalInfo: {
        contractNumber: {
            fieldName: "Contract Number",
            displayType: "input",
            required: true
        },

        contractType: {
            fieldName: "Contract Type",
            displayType: "dropdown",
            required: true,
            options: [
                "New Contract",
                "Renewal"
            ]
        },

        contractDate: {
            fieldName: "Contract Date",
            displayType: "date",
            required: false
        }
    }
};
```

**How it works:**

1. An administrator or authorized user defines the required fields through the Custom Field interface.
2. The application maintains the field definitions and properties in the schema.
3. The application loads the relevant schema when the supported module is opened.
4. The initial data structure is prepared for the configured fields.
5. The dynamic field component reads the schema and generates the corresponding input components.
6. Users enter or select values in the generated fields.
7. The component updates the corresponding data payload and communicates the updated information to the parent component.

**Advantages:**

- Administrators can configure supported fields through the interface.
- Adding or modifying configured fields generally does not require developers to write separate input components for each field.
- The same dynamic field framework can be reused across supported modules.
- Field properties can be managed through configuration settings.
- The application can support different field requirements for different organizations and modules.

**Note:** The configuration-driven approach still requires developers to implement the reusable framework and integrate it with each supported module. It does not mean that every new module becomes automatically compatible with Custom Fields.

#### C. Comparison Between Both Architectures

| Non-Configuration-Driven Architecture | Configuration-Driven Architecture |
|---|---|
| Fields are defined directly in application code. | Fields are defined through configuration settings. |
| Developers manually create individual form fields. | A reusable dynamic component generates fields based on the schema. |
| Adding a new field generally requires code changes. | Supported fields can generally be added through the configuration interface. |
| Field properties are maintained in the component code. | Field properties are maintained in the schema. |
| Similar forms may require repeated field implementations. | A common framework can be reused across supported modules. |
| Changes depend on developer modifications. | Authorized users can manage supported field configurations through the interface. |

#### D. How Configuration-Driven Architecture Works in the Custom Field Framework

The Custom Field framework follows the configuration-driven approach by separating field definitions from the actual information entered by users.

It uses three important components:

**1. Schema**

The schema contains the field definitions and configuration properties, such as field name, display type, mandatory settings, and visibility.

**2. Data Payload**

The data payload maintains the actual values entered or selected by users in the generated form fields.

**3. Dynamic Field Component**

The dynamic field component reads the schema and corresponding data payload. It generates the appropriate input components and manages updates to the form data.

The relationship between these components can be represented as follows:

```text
Custom Field Configuration
          |
          v
    Schema Preparation
          |
          v
   Initial Data Preparation
          |
          v
   Dynamic Field Component
          |
          v
    Generated Form Fields
          |
          v
       User Data Entry
          |
          v
      Data Payload Update
```

For example, when a user opens the Create Order page, the application loads the Order module's field configuration and prepares the corresponding form data. The dynamic field component uses these details to display the configured fields.

When the user enters a Contract Number or selects a Contract Type, the corresponding values are updated in the data payload.

Overall, the Custom Field framework uses Configuration-Driven Architecture to separate field configuration from form implementation. This makes it possible to manage supported field definitions through the interface and generate form fields dynamically using a reusable component.


### 2.6 Dynamic Field Rendering

Dynamic Field Rendering is one of the central capabilities of the Custom Field framework. It allows the application to generate form fields automatically based on the field configurations maintained in the schema.

In a traditional form, developers manually define each input field in the application code. However, in the Custom Field framework, the application uses a reusable Vue component called `dynamicFieldsComponent.vue` to display configured fields.

The component receives the field configuration (schema) and the corresponding form data from its parent component. It reads the configuration, identifies the fields that need to be displayed, checks their visibility settings, and selects the appropriate input component based on each field's display type.

This means that the same dynamic component can be reused in different supported application modules, even when those modules have different field configurations.

For example, the Order module may require fields such as Account Name, Order Due Date, and Description, while another module may require fields such as Opportunity Name, Estimated Value, and Close Date. The dynamic field component can display the respective fields based on the configuration supplied by each module.

#### A. Role of `dynamicFieldsComponent.vue`

`dynamicFieldsComponent.vue` is a reusable component responsible for displaying and managing configured form fields.

Instead of writing separate template code for every additional field, the parent component passes the required configuration and data to this dynamic component.

The component uses the supplied information to:

- Identify the fields belonging to the selected section.
- Check whether each field is configured to be displayed.
- Determine the input component based on the field's display type.
- Display the corresponding field label and current value.
- Apply configured field properties, such as mandatory settings.
- Handle changes made by users.
- Communicate updated form data to the parent component.

For example, when the user opens the Create Order page, the parent component provides the Order schema and current order data to `dynamicFieldsComponent.vue`. The dynamic component uses these inputs to generate the fields required for the selected section.

#### B. How the Parent Component Passes Information

The dynamic field component does not independently decide which module's configuration it should load. The parent component provides the required information through component properties (props).

In the Order module, the parent component is `order-overview-v2.vue`.

The parent component passes the schema, form data, selected section, viewing mode, and layout information to the dynamic component.

**Example:**

```vue
<dynamicFieldsComponent
    :view-mode="'createAndEditView'"
    :schema-payload="schemaPayload"
    :data-payload="orderData"
    :schema-filter="section.layout.columns[0].value"
    :layout="'2-column'"
    :module="{ name: 'order', code: 'order' }"
    @updated-payload="handleDataUpdate"
/>
```

**Explanation of the properties:**

| Property | Purpose |
|---|---|
| `schemaPayload` | Provides the field definitions and configuration properties. |
| `dataPayload` | Provides the current form data, including initialized or user-entered values. |
| `schemaFilter` | Identifies the section of the schema that needs to be displayed. |
| `viewMode` | Specifies the mode in which the dynamic fields are displayed, such as Create and Edit view. |
| `layout` | Specifies how the fields should be arranged, such as a one-column or two-column layout. |
| `module` | Identifies the application module using the dynamic component. |
| `updated-payload` | Event emitted by the child component to communicate updated form data to the parent component. |

The parent component supplies these properties so that the dynamic component can display the correct fields using the appropriate configuration.

#### C. Selecting the Fields for the Current Section

A form may contain multiple tabs and sections. Each section can have its own set of configured fields.

The dynamic component does not need to process every field in the complete schema when displaying one particular section. It uses the `schemaFilter` property to identify the selected section.

The `rightLists[schemaFilter]` collection is used in the rendering template to access the field definitions belonging to that section.

**Example schema:**

```js
const schemaPayload = {
    generalInfo: {
        contractNumber: {
            fieldName: "Contract Number",
            displayType: "input"
        },
        contractType: {
            fieldName: "Contract Type",
            displayType: "dropdown"
        }
    },

    contactInfo: {
        emailId: {
            fieldName: "Email ID",
            displayType: "email"
        },
        phoneNumber: {
            fieldName: "Phone Number",
            displayType: "phonenumber"
        }
    }
};
```

In this example, the schema contains two sections:

- `generalInfo` contains Contract Number and Contract Type.
- `contactInfo` contains Email ID and Phone Number.

If the selected `schemaFilter` is `generalInfo`, the component accesses the field definitions belonging to that section.

If the selected `schemaFilter` is `contactInfo`, it accesses the fields belonging to the Contact Info section instead.

This allows the same dynamic component to display different groups of fields depending on the section selected by the parent component.

#### D. Checking Field Visibility Before Rendering

After identifying the fields belonging to the selected section, the component checks whether each field should actually be displayed.

The application uses visibility properties in the field configuration to determine whether a field is eligible for rendering.

The following conditions are used in the rendering logic:

```js
field.show &&
field?.others?.isVisible
```

**Explanation:**

- `field.show`: Checks whether the field is enabled for display.
- `field?.others?.isVisible`: Checks the additional visibility setting maintained under the field's `others` configuration.

Both conditions must be satisfied for the field to pass these visibility checks.

For example:

| Field | `show` | `others.isVisible` | Rendering result |
|---|---|---|---|
| Contract Number | `true` | `true` | Passes visibility checks |
| Contract Type | `false` | `true` | Does not pass visibility checks |
| Contract Date | `true` | `false` | Does not pass visibility checks |

The component also checks whether the field's display type has a corresponding rendering branch in the template.

Therefore, a field is displayed only when the required visibility conditions are satisfied and its display type is supported by the rendering logic.

#### E. Selecting the Input Component Based on Display Type

Each configured field has a `displayType` property. This property determines which type of user interface component should be used to display the field.

The dynamic component reads this property and follows the corresponding rendering branch in its template.

For example:

| Display Type | Corresponding UI Component | Purpose |
|---|---|---|
| `input` | Text input | Allows users to enter text. |
| `dropdown` | `hlx-select` | Allows users to select an option. |
| `lookup` | `lookupComponent` | Allows users to search for and select a record. |
| `date` | Date input component | Allows users to select a date. |
| `textarea` | Text area component | Allows users to enter longer text. |
| `number` | Number input | Allows users to enter numerical values. |
| `checkbox` | Checkbox component | Allows users to select or clear a checkbox. |
| `radio` | Radio component | Allows users to select an option from a group. |

The application contains additional display types and corresponding rendering branches.

**Simplified example:**

```vue
<template
    v-for="(field, key) in rightLists[schemaFilter]"
    :key="key"
>
    <div
        v-if="
            field.show &&
            field?.others?.isVisible &&
            field.displayType === 'input'
        "
    >
        <label>
            {{ field.fieldName }}
        </label>

        <input type="text" />
    </div>
</template>
```

**Explanation of the code:**

1. `rightLists[schemaFilter]` retrieves the fields belonging to the selected section.
2. `v-for` iterates through the configured fields one by one.
3. `field.show` checks whether the field is enabled for display.
4. `field?.others?.isVisible` checks the additional visibility setting.
5. `field.displayType === 'input'` checks whether the current field is an input field.
6. When all the conditions are satisfied, Vue renders the corresponding field in the form.

This is a simplified example showing the rendering of an input field. The actual application contains additional rendering branches for other supported field types.

#### F. Selecting the Corresponding Form Data

Displaying a field is only one part of dynamic rendering. The component must also access the correct data associated with that field.

The parent component supplies the complete form data through `dataPayload`.

However, the form data may contain multiple sections. Therefore, the dynamic component uses a computed property called `dataChunk` to identify the data belonging to the currently selected section.

**Example code:**

```js
dataChunk() {
    const isArray = Array.isArray(
        this.dataPayload[this.schemaFilter]
    );

    return isArray
        ? this.dataPayload[this.schemaFilter][this.variables.index]
        : (this.dataPayload[this.schemaFilter] ?? {});
}
```

**Explanation:**

1. The component accesses the data using the selected `schemaFilter`.
2. `Array.isArray()` checks whether the selected section contains an array.
3. If the section contains an array, the component retrieves the item at the specified index.
4. If the section contains an object, the component retrieves that section's object directly.
5. If the selected section does not contain data, an empty object is returned.

This allows the same dynamic component to work with both object-based and array-based sections.

**Example 1 – Object-based section**

```js
const orderData = {
    generalInfo: {
        contractNumber: "CN-2026-001",
        contractType: "New Contract"
    }
};
```

If `schemaFilter` is `generalInfo`, the component retrieves:

```js
{
    contractNumber: "CN-2026-001",
    contractType: "New Contract"
}
```

The component can then use these values when displaying the corresponding fields.

**Example 2 – Array-based section**

```js
const orderData = {
    sites: [
        {
            siteName: "Site A"
        },
        {
            siteName: "Site B"
        }
    ]
};
```

If `schemaFilter` is `sites` and `variables.index` is `1`, the component retrieves:

```js
{
    siteName: "Site B"
}
```

This is useful when a section contains multiple records, such as multiple site entries.

#### G. Updating Field Values When Users Enter Information

Dynamic field rendering also handles changes made by users.

When a user enters a value, selects an option, or changes information in a generated field, the dynamic component updates the corresponding property in the form data.

The component uses the `updateFieldValue()` method to handle field updates.

**Example code:**

```js
updateFieldValue(value, field) {
    this.dataChunk[field.fieldName] = value;

    this.$emit(
        "updated-payload",
        this.dataPayload
    );
}
```

**Explanation:**

1. The user enters or selects a value in a generated field.
2. The field component triggers an update.
3. `updateFieldValue()` receives the new value and the corresponding field information.
4. `this.dataChunk[field.fieldName]` updates the value associated with that field in the selected section.
5. `$emit()` sends an event named `updated-payload` along with the updated form data.
6. The parent component receives this event and can process the updated data.

For example, if the user enters `CN-2026-001` in the Contract Number field, the corresponding data property is updated.

```js
const orderData = {
    generalInfo: {
        contractNumber: "CN-2026-001"
    }
};
```

This allows the parent component to receive the latest form information from the dynamic component.

#### H. How Dynamic Field Rendering Works in the Create Order Page

The complete process can be understood using the Create Order page in the Order module.

Consider an administrator who has configured the following additional fields:

| Field Name | Display Type | Mandatory |
|---|---|---|
| Contract Number | Input | Yes |
| Contract Type | Dropdown | Yes |
| Contract Date | Date | No |
| Internal Remarks | Textarea | No |

When a user opens the Create Order page, the following process takes place:

1. **Schema is provided:** The parent component supplies the configured Order schema to `dynamicFieldsComponent.vue`.
2. **Form data is provided:** The parent component supplies the corresponding order data through `dataPayload`.
3. **Section is selected:** The component uses `schemaFilter` to identify the section whose fields need to be displayed.
4. **Fields are examined:** The component iterates through the configured fields in that section.
5. **Visibility is checked:** The component checks the field's visibility properties.
6. **Input type is identified:** The component reads `displayType` to determine which UI component should be displayed.
7. **Fields are generated:** The corresponding input components are displayed in the Create Order form.
8. **User enters information:** The user enters values or selects options in the generated fields.
9. **Form data is updated:** The component updates the corresponding values and emits the `updated-payload` event to the parent component.

**Expected result:**

The Create Order page displays the configured Contract Number, Contract Type, Contract Date, and Internal Remarks fields in the appropriate section and layout.

The fields are generated using the schema and reusable dynamic component rather than requiring separate manually written form elements for each configured field.

#### I. Benefits of Dynamic Field Rendering

Dynamic field rendering provides the following benefits:

- **Reusability:** The same dynamic component can be used across different supported application modules.
- **Flexibility:** Different modules can display different fields based on their respective configurations.
- **Reduced Manual Coding:** Developers do not need to create a separate template element for every configured additional field.
- **Configuration-Based Display:** Field visibility and input types are determined using the configured schema properties.
- **Consistent Behaviour:** Supported field types can follow a common rendering and data-update approach.
- **Simplified Maintenance:** Changes to supported field configurations can be managed through the Custom Field interface rather than individually modifying every form template.

Overall, Dynamic Field Rendering connects the field configuration with the actual user interface. The schema defines which fields are available and how they should behave, while the dynamic component uses those definitions and the corresponding form data to generate the required fields.

This makes the Custom Field framework reusable and allows supported application modules, such as Orders, to display configurable fields according to their business requirements.


## 2.7 Communication Between Dynamic Field Component and Parent Component

The Custom Field framework uses communication between two Vue components to display fields and manage the data entered by users.

In the Order module:

- **Parent Component:** `order-overview-v2.vue`
- **Child Component:** `dynamicFieldsComponent.vue`

The parent component manages the overall Order form, while the child component is responsible for displaying the configured fields and handling field-level interactions.

Both components communicate using **Props** and **Events**.

### 2.7.1 Parent-to-Child Communication (Props)

Props are used to pass information from a parent component to a child component.

The parent component passes the field configuration and current form data to `dynamicFieldsComponent.vue`.

The following properties are passed:

| Property | Purpose |
|---|---|
| `schemaPayload` | Contains the field definitions and configurations, such as field name, field type, mandatory status, and visibility settings. |
| `dataPayload` | Contains the current form data, including the values entered by the user. |
| `schemaFilter` | Identifies the section whose configured fields need to be displayed. |
| `viewMode` | Specifies the form mode, such as Create and Edit view. |
| `layout` | Determines how the fields are arranged, such as one-column or two-column layout. |
| `module` | Identifies the application module using the dynamic field component. |

Example:

```vue
<dynamicFieldsComponent
  :view-mode="'createAndEditView'"
  :schema-payload="schemaPayload"
  :data-payload="orderData"
  :schema-filter="section.layout.columns[0].value"
  :layout="'2-column'"
  :module="{ name: 'order', code: 'order' }"
/>
```

In this example, the parent component supplies the required configuration and data. The child component uses this information to display the appropriate fields in the Order form.

### 2.7.2 Child-to-Parent Communication (Events)

Events are used by a child component to notify its parent component about changes or actions.

For example, when a user enters or changes a field value, the child component updates the corresponding form data and emits an event named `updated-payload`.

The parent component listens for this event and handles the updated data using the `handleDataUpdate()` method.

Example:

```vue
<dynamicFieldsComponent
  :schema-payload="schemaPayload"
  :data-payload="orderData"
  @updated-payload="handleDataUpdate"
/>
```

In this example:

- `@updated-payload` listens for the event emitted by the child component.
- `handleDataUpdate()` is the method in the parent component that receives the updated form data.

### 2.7.3 Events Emitted by the Dynamic Field Component

The dynamic field component emits different events to communicate with the parent component.

| Event Name | Parent Component Method | Purpose |
|---|---|---|
| `updated-payload` | `handleDataUpdate()` | Sends updated form data to the parent component. |
| `has-dep-vis-rule` | `triggerVisRuleManually()` | Notifies the parent about dependent visibility rules. |
| `additional-lookup-attribute` | `additionalLookupAttribute()` | Sends additional attributes related to lookup fields. |
| `is-validation-error` | `validationErrorOverview()` | Notifies the parent about validation errors. |
| `initial-data` | `intialDataForDiscard()` | Sends initial data used for discard handling. |
| `emit-schema` | `updatedSchema()` | Sends updated field configuration to the parent component. |
| `lookup-completed` | `lookupCompleted()` | Notifies the parent when lookup processing is completed. |
| `custom-logic` | `customLogicFunction($event)` | Sends custom-logic information to the parent component. |
| `remap-completed` | `validateSection()` | Notifies the parent when remapping is completed. |
| `validate-other-section-fields` | `triggerOtherSectionsValidations()` | Requests validation of fields in other sections. |
| `is-validation-error-form` | `updateValidationPayload(...)` | Updates the validation state for the selected section and subtab. |
| `loader` | `handleLoader()` | Communicates the loading state to the parent component. |

**Note:** Props and events have different purposes. Props pass information from the parent to the child, whereas events communicate information from the child back to the parent.

### 2.7.4 Example: Updating a Field Value in the Order Form

Consider a user entering a value into a field on the Create Order page.

The communication process takes place as follows:

1. The parent component passes the field configuration (`schemaPayload`) and form data (`orderData`) to the child component.
2. The child component reads the configuration and displays the appropriate field.
3. The user enters or changes a value.
4. The child component updates the corresponding value in the form data.
5. The child component emits the `updated-payload` event.
6. The parent component receives the updated data through `handleDataUpdate()`.

The following diagram represents the communication flow:

```text
Parent Component
order-overview-v2.vue
        |
        | Passes schemaPayload and orderData
        v
Child Component
dynamicFieldsComponent.vue
        |
        | Displays configured fields
        v
User enters or changes a field value
        |
        v
Child component updates form data
        |
        | Emits updated-payload
        v
Parent Component
order-overview-v2.vue
        |
        v
handleDataUpdate()
```

### 2.7.5 Benefits of Parent-Child Communication

Parent-child communication helps the Custom Field framework to:

- **Share Field Configuration:** Pass configured field definitions and properties to the dynamic field component.
- **Manage Form Data:** Send updated field values back to the parent component.
- **Handle Validation:** Communicate validation errors and requests between components.
- **Manage Field Visibility:** Notify the parent about dependent visibility rule changes.
- **Support Lookup Fields:** Communicate lookup-related attributes and completion status.
- **Coordinate Form Operations:** Handle schema updates, loading status, remapping, and discard-related information.

Overall, parent-child communication connects the dynamic field component with the Order module. It allows the child component to handle field-level operations while the parent component manages the overall form and its data.
```


## 2.8 Field Validation and Visibility Rules

Field validation and visibility rules are important features of the Custom Field framework.

They control two things:

- **Field Validation:** Determines whether the information entered by the user satisfies the configured field requirements.
- **Field Visibility:** Determines whether a field should be displayed based on its visibility configuration and conditions.

These configurations help ensure that users enter the required information and see the relevant fields while creating or editing records.

### 2.8.1 Field Validation

Field validation is the process of checking whether the value entered by a user satisfies the configured conditions.

For example, consider a Contract Number field configured as mandatory.

When a user creates an order:

- If the user enters a contract number, the field has a value to validate.
- If the user leaves the field empty, the mandatory-field validation can identify the missing value.

The Custom Field configuration includes properties such as `required` to identify mandatory fields.

| Property | Purpose |
|---|---|
| `required` | Determines whether the field must contain a value. |
| Field Validation | Allows validation conditions to be configured for a field. |
| Validation Message | Defines the message displayed when a validation condition is not satisfied. |

### 2.8.2 Field Validation Rules

The Field Validation tab is available when configuring an individual field.

It allows authorized users to configure validation conditions and corresponding validation messages.

For example:

| Configuration | Example |
|---|---|
| Field Name | Customer Type |
| Input Type | Radio |
| Condition | Is empty |
| Validation Message | A message indicating that the field must be completed. |

When the configured validation condition is satisfied, the application can identify the field as having a validation issue.

Validation messages can be configured for supported languages, such as English and French.

### 2.8.3 Validation in the Order Form

The `dynamicFieldsComponent.vue` component handles field-level validation and communicates validation information to its parent component.

The parent component, `order-overview-v2.vue`, manages the overall Order form and receives validation-related events.

The application uses validation-related properties and events, including:

| Property or Event | Purpose |
|---|---|
| `validateAllFields` | Indicates whether validation should be triggered for all fields. |
| `tabValidationPayload` | Contains validation information associated with form sections or tabs. |
| `is-validation-error` | Notifies the parent component about validation errors. |
| `is-validation-error-form` | Communicates updates to the validation state for a selected section or subtab. |
| `validate-other-section-fields` | Requests validation of fields in other sections. |

This allows validation information from individual fields and sections to be communicated to the parent component.

### 2.8.4 Field Visibility Rules

Field visibility rules determine whether a configured field should be displayed in the form.

The Visibility Rule tab is available when editing an individual field.

Authorized users can configure conditions that control when a field should appear.

For example:

- A field can be configured to appear only when a particular condition is satisfied.
- A field can be configured with an action such as **Show field**.
- Multiple conditions can be configured where supported.

The visibility configuration helps display relevant fields based on the information selected or entered by the user.

### 2.8.5 Visibility in Dynamic Field Rendering

The `dynamicFieldsComponent.vue` component checks the field's visibility properties before rendering it.

The application uses conditions such as:

```javascript
field.show && field?.others?.isVisible
```

Explanation:

- `field.show` checks whether the field is enabled for display.
- `field.others.isVisible` checks the field's visibility state.
- Both conditions must be satisfied for the field to pass this visibility check.

The component also checks the field's `displayType` to determine which input component should be displayed.

### 2.8.6 Dependent Visibility Rules

Dependent visibility allows the visibility of one field to be related to another field or configured condition.

For example, an Order form may contain a field whose display depends on a previously selected option.

When the relevant field value changes, the application can trigger the visibility-rule processing to determine whether the dependent field should be displayed.

The dynamic field component communicates dependent visibility information to the parent component through the following event:

| Event | Parent Method | Purpose |
|---|---|---|
| `has-dep-vis-rule` | `triggerVisRuleManually()` | Notifies the parent component about dependent visibility rules. |

This communication helps the parent and child components coordinate visibility-related updates.

### 2.8.7 Importance of Validation and Visibility Rules

Field validation and visibility rules provide the following benefits:

- Help ensure that mandatory information is entered.
- Allow field-specific validation conditions to be configured.
- Provide validation messages when configured conditions are not satisfied.
- Control which fields are displayed in the form.
- Support conditional field visibility.
- Help maintain relevant and consistent information in the Order form.


## 2.9 Custom Logic and Data Mapping

### 2.9.1 Overview of Custom Logic

Custom Logic provides a configuration area for defining additional data-handling logic for fields and sections.

In the Custom Field module, the Custom Logic tab is available in two places:

- **Field-Level Custom Logic:** Available when editing an individual field.
- **Section-Level Custom Logic:** Available when editing a section.

These configurations allow additional logic to be associated with the selected field or section.

### 2.9.2 Field-Level Custom Logic

When a user opens an individual field for editing, the configuration drawer provides the following tabs:

1. Configuration
2. Visibility Rule
3. Field Validation
4. Custom Logic

The Custom Logic tab includes a data mapping configuration.

For example, the Customer Type field in the Order module has a Custom Logic configuration with the data mapping option enabled.

### 2.9.3 Understanding Data Mapping

Data mapping refers to associating or transforming values between the field configuration and the form's data structure.

In the Order module's dynamic field implementation, two important data objects are:

| Property | Description |
|---|---|
| `dataChunk` | Represents the data associated with the currently selected section. |
| `dataPayload` | Represents the complete form data passed to the dynamic field component. |

The dynamic field component uses `dataChunk` to access and update values belonging to the selected section.

### 2.9.4 Customer Type – Data Mapping Example

The Custom Logic configuration for the Customer Type field contains the following visible script:

```javascript
this.dataChunk.customerType =
    this.dataChunk.customerType.value ||
    this.dataChunk.customerType;

this.dataPayload.generalInfo["id"] =
```

**Explanation:**

- `this.dataChunk.customerType` accesses the Customer Type value in the current section.
- `.value` accesses the `value` property when the field value is stored as an object.
- The `||` operator provides an alternative when the `.value` property is not available or is falsy.
- `this.dataPayload.generalInfo` accesses the General Info section in the complete form data.
- `["id"]` refers to the `id` property within that section.

**Note:** The available source shows only part of this script. The remaining assignment is incomplete, so its final mapping destination and behavior cannot be confirmed from the visible code.

### 2.9.5 Section-Level Custom Logic

When editing a section, the Edit Section drawer provides two tabs:

- **Configuration:** Used to configure the section layout and related display settings.
- **Custom Logic:** Provides an area for section-specific custom logic.

The section configuration and field configuration serve different purposes. Field-level logic is associated with an individual field, whereas section-level logic is associated with the selected section.

The exact execution behavior of section-level custom logic depends on the configured script.

### 2.9.6 Communication of Custom Logic with the Parent Component

The dynamic field component also communicates custom logic information to its parent component.

The source identifies the following event:

| Child Event | Parent Method | Purpose |
|---|---|---|
| `custom-logic` | `customLogicFunction($event)` | Passes custom logic information from the dynamic field component to the parent component. |

This allows the parent component, `order-overview-v2.vue`, to receive the custom logic event emitted by `dynamicFieldsComponent.vue`.

### 2.9.7 Importance of Custom Logic and Data Mapping

Custom Logic and Data Mapping are useful for:

- Handling additional field-specific data requirements.
- Associating field values with the appropriate form data structure.
- Supporting additional data transformations where configured.
- Supporting section-specific data-handling requirements.
- Communicating custom logic information between child and parent components.

