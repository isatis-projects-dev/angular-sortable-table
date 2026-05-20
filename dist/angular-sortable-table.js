var angular = require('angular');
var componentModule = angular.module('angular-sortable-table', []).name;

module.exports = componentModule;
'use strict';

angular.module('angular-sortable-table')
    .factory('SortableService', function () {
        return {
            sortOn: []
        };
    });
'use strict';

angular.module('angular-sortable-table')
    .directive('sortOn', ["SortableService", function (SortableService) {
        return {
            restrict: 'A',
            require: '^^sortable',
            scope: {
                sortOn: '@'
            },
            link: function (scope, element, attrs, sortableCtrl) {
                element.css('cursor', 'pointer');
                function updateStyle(newSortOn) {
                    element.toggleClass('sorting-asc', newSortOn.on === scope.sortOn && newSortOn.asc);
                    element.toggleClass('sorting-desc', newSortOn.on === scope.sortOn && !newSortOn.asc);
                    element.toggleClass('sorting-both', newSortOn.on !== scope.sortOn);
                }

                sortableCtrl.register(updateStyle);
                element.on('click', function () {
                    sortableCtrl.update(scope);
                });
            }
        };
    }]);
'use strict';

angular.module('angular-sortable-table')
    .directive('sortable', ["SortableService", function (SortableService) {
        return {
            restrict: 'A',
            scope: {
                sortable: '=?',
                sortableDefault: '@',
                onSort: '&?'
            },
            controller: ["$scope", "$rootScope", function ($scope, $rootScope) {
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
            }]
        };
    }]);