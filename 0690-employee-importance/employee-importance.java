/*
// Definition for Employee.
class Employee {
    public int id;
    public int importance;
    public List<Integer> subordinates;
};
*/

class Solution {
    public int getImportance(List<Employee> employees, int id) {
        Map<Integer, Employee> byId = new HashMap<>();
        for (Employee e : employees) {
            byId.put(e.id, e);
        }
        return dfs(byId, id);
    }

    private int dfs(Map<Integer, Employee> byId, int id) {
        Employee emp = byId.get(id);
        int total = emp.importance;
        for (int subId : emp.subordinates) {
            total += dfs(byId, subId);
        }
        return total;
    }
}
