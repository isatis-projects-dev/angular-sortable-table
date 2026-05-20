'use strict';

angular.module('angular-sortable-table')
    .directive('sortable', function (SortableService) {
        return {
            restrict: 'A',
            scope: {
                sortable: '=?',
                sortableDefault: '@',
                onSort: '&?'
            },
            controller: function ($scope, $rootScope) {
                var id = $scope.$id;
                var children = [];

                SortableService.sortOn[id] = {
                    asc: $scope.sortableDefault.indexOf('-') > -1 ? false : true,
                    on: $scope.sortableDefault.replace('-', ''),
                    ngOn: $scope.sortableDefault
                };

                $scope.sortable = SortableService.sortOn[id];
                return {
                    update: function (scope) {
                        SortableService.sortOn[id].asc = scope.sortOn === SortableService.sortOn[id].on ? !SortableService.sortOn[id].asc : true;
                        SortableService.sortOn[id].ngOn = (SortableService.sortOn[id].asc ? '' : '-') + scope.sortOn;
                        SortableService.sortOn[id].on = scope.sortOn;

                        children.forEach(function (child) {
                            child(SortableService.sortOn[id]);
                        });

                        $rootScope.$digest();

                        if (typeof $scope.onSort === "function")
                            $scope.onSort()(SortableService.sortOn[id]);
                    },
                    register: function (child) {
                        child(SortableService.sortOn[id]);
                        children.push(child);
                    }
                };
            }
        };
    });