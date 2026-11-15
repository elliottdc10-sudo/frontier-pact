import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import roost_physics_lab as roost
import toll_paper_sim as toll


class TollLabTests(unittest.TestCase):
    def test_budget_allocator_respects_budget_and_front_cap(self):
        bids = toll.allocate_budget(11, ["A", "B", "C", "D"], {n: 1.0 for n in "ABCD"}, cap=3)
        self.assertLessEqual(sum(bids.values()), 11)
        self.assertLessEqual(len(bids), 3)
        self.assertTrue(all(amount > 0 for amount in bids.values()))

    def test_model_a_frontier_is_connected_to_home(self):
        owners = {"A": 0, "D": 0, "F": 1}
        self.assertEqual(toll.legal_nodes("A", owners, 0), ["B", "C"])

    def test_same_seed_toll_match_is_deterministic(self):
        self.assertEqual(toll.run_match("B", "aggressor", "randomized", 12345),
                         toll.run_match("B", "aggressor", "randomized", 12345))


class RoostLabTests(unittest.TestCase):
    def test_parameter_grid_has_seventy_five_cells(self):
        self.assertEqual(len(roost.parameter_grid()), 75)

    def test_isolated_boid_receives_no_phantom_origin_force(self):
        params = roost.Params(1.8, 8.0, 0.82)
        isolated = [roost.Boid(300.0, 200.0, 0.0, 0.0)]
        updated = roost._step(isolated, params, [])
        self.assertEqual((updated[0].x, updated[0].y, updated[0].vx, updated[0].vy),
                         (300.0, 200.0, 0.0, 0.0))

    def test_movement_segment_detects_nest_crossing(self):
        previous = [roost.Boid(44.0, 120.0, -8.0, 0.0)]
        updated = [roost.Boid(36.0, 120.0, -8.0, 0.0)]
        survivors, banked = roost.bank_crossings(previous, updated)
        self.assertEqual(survivors, [])
        self.assertEqual(len(banked), 1)
        self.assertEqual(banked[0][1], 0)

    def test_seeded_roost_replay_hash_matches(self):
        params = roost.Params(1.1, 8.0, 0.82)
        self.assertEqual(roost.digest_reveal(777, params), roost.digest_reveal(777, params))

    def test_full_match_ledger_conserves_boids(self):
        result = roost.run_match(888, roost.Params(1.1, 8.0, 0.82))
        self.assertTrue(result["conserved"])
        self.assertEqual(result["banked_total"] + result["attrition_removed"] + result["survivors"], 48)


if __name__ == "__main__":
    unittest.main()
