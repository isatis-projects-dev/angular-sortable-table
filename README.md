# Sortable Tables
This library allows you to quickly setup a table with sortable headers.

To get started add the following modules:
```javascript
import angularSortableTable from 'angular-sortable-table'
import 'angular-sortable-table/dist/styles.css'
...

angular.module('myAppModule', [
    ...,
    angularSortableTable
]);
```
---
## supported directives
- [sortable](#sortable)
  - [sortable-default](#sortable-default) (property of sortable)
  - [on-sort](#on-sort) (property of sortable)
- [sort-on](#sort-on)

---
### sortable
This is a required directive which should be put on the `table` tag.  
You can set its value to an object in the controller. If there is a value set, you can then access the object throughout your template/controller.

```html
<table sortable="$ctrl.mySortObject"
       sortable-default="id">
    ...
    <tbody>
        <tr ng-repeat="item in $ctrl.items | orderBy:$ctrl.mySortObject.ngOn">
            <td>{{item.id}}</td>
        ...
```

### sortable-default
This property is required, and its value must be set to one of the [`sort-on`](#sort-on) types.

```html
<table sortable
       sortable-default="myFirstType">
    <thead>
        <tr>
            <th sort-on="myFirstType">
                <th sort-on="mySecondType">
        ...
```
### on-sort
This is an optional property. If it's value is set to a function, then that function will be executed whenever a `th` tag with the [`sort-on`](#sort-on) directive is clicked, otherwise it will be ignored.

```html
<table sortable
       sortable-default="id"
       on-sort="$ctrl.mySortFunction">
...
```
*(You have to define the function in the controller)*

### sort-on
This is a directive you should put on a `th` tag.  
For example: if you have a JSON object like so:
```json
[
    { "id": 1, "name": "hey", "value": 4 },
    { "id": 2, "name": "bye", "value": 8 }
]
```
Put a [`sort-on`](#sort-on) directive on a `th` tag, and give it the value: "id".

```html
<table sortable
       sortable-default="id">
    <thead>
        <tr>
            <th sort-on="id">
...
```
---
#### Sortable Properties
There are 3 properties on the `sortable object` (explained [here](#sortable)).  
[`asc`](#asc), [`on`](#on), [`ngOn`](#ngOn)

#### asc
A bool which indicates whether it's sorting ascending or descending.

#### on
A string which indicates what type it's sorting on  
Example: 'myType'

#### ngOn
A string with '-' in front of [`on`](#on) if [`asc`](#asc) is true.  
Example: '-myType'

---
#### Basic Table Example
```html
<table sortable="$ctrl.sort"
       sortable-default="id">
    <thead>
        <tr>
            <th sort-on="id">ID</th>
            <th sort-on="name">Name</th>
            <th sort-on="value">Value</th>
        </tr>
    </thead>
    <tbody>
        <tr ng-repeat="item in $ctrl.items | orderBy:$ctrl.sort.ngOn ">
            <td>{{item.id}}</td>
            <td>{{item.name}}</td>
            <td>{{item.value}}</td>
        </tr>
    </tbody>
</table>
```
*This example uses the JSON object shown [here](#sort-on)*