# HW7 · Interactive Branch-and-Bound Solver

I built this solver for ESI 4312 to show how Branch-and-Bound finds the best integer solution and proves it is optimal. You can follow one decision at a time or generate the full tree and inspect any node.

## How to use the solver

1. **Open the app.** Follow the project's GitHub Pages link if it has been published. To run the downloaded copy, extract the ZIP and open `index.html` in your browser.
2. **Select Next step to solve the root LP.** The root relaxation gives `(x₁, x₂) ≈ (4.8889, 2.2222)` and `z ≈ 63.5556`. This is an upper bound because the relaxation allows fractional values. Since x₁ must be an integer, every possible integer solution belongs to one of the two branches labeled **x₁ ≤ 4** and **x₁ ≥ 5**.
3. **Select Next step twice more.** At the third step, node **N4** gives the first integer solution, (4, 2), with z = 54. The app records this as the *incumbent*, meaning the best integer solution found so far. Select N4 or an earlier node to see its branch restrictions, LP coordinates, upper bound, and decision. Inspecting a node leaves the search at its current step.
4. **Select Run to completion.** The final result is **(1, 5), z = 63, with 13 nodes explored**. To see why finding the answer and proving it are separate steps, select **N13** and then **N3**. N13 found the winning solution at step 10. N3 was explored last and reached only z = 62, so the incumbent stayed at 63 and the search ended.
5. **Select Reset** to clear the tree and incumbent and start again at the root.

## How my solver meets the HW7 rubric

| HW7 requirement | Where to check it |
|---|---|
| Problem formulation | **Integer program** displays the objective, maximize z = 8x₁ + 11x₂, subject to 5x₁ + 7x₂ ≤ 40, 4x₁ + 2x₂ ≤ 24, and x₁, x₂ nonnegative integers. |
| LP relaxation | **Root LP relaxation** displays the continuous solution and objective after the first step. I compute it by evaluating feasible intersections of constraint boundaries. The same calculation includes all inherited restrictions when solving a child node. |
| Branching, bounding, and pruning | In `solver.js`, I branch on the first fractional variable, explore the lower branch first, and use the node's LP objective as its upper bound. An infeasible node closes, an integer LP optimum closes its subtree, and a fractional node is pruned if its upper bound cannot improve the incumbent. In this run, inspect **N11** for an infeasible branch. The traversal never needs the fractional bound-pruning rule. |
| Interactive visualization | The **Search tree** grows from the nodes the algorithm generates. Each child shows the inequality that created it. Select any node to read its status and the reason for the decision in **Node inspector**. |
| Final results | **Certified optimum**, **Objective value**, and **Nodes explored** summarize the completed search. The count includes each processed LP once, even when it is infeasible. You can check the final objective directly: 8(1) + 11(5) = 63. |

## Publishing this project on GitHub Pages

Create a public GitHub repository and upload the extracted files to the root of the `main` branch, with `index.html` at the top level. Under **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/ (root)**, and save. After deployment, open **Visit site** in a private browser window and run the solver once. The public site URL is the link to submit on Canvas.
