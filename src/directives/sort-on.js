'use strict';

angular.module('angular-sortable-table')
    .directive('sortOn', function (SortableService) {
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
    });