// Chess problems from the Lichess puzzle database (CC0), easiest kind first. Ten are drawn for each day, one of each kind.
// One problem a line: position, side to move, castling, en passant, then the opponent's last move and the solution.
const PUZZLES = {
  mateIn2: `8/3q1kpp/3Bpp2/1pQ5/p1bPp3/P3P2P/1P3PP1/6K1 b - - d7e8 c5h5 g7g6 h5h7
r1b2rk1/ppq2pBp/4p3/8/5R2/5Q2/P5PP/5RK1 b - - g8g7 f4g4 g7h8 f3f6
8/8/1p2R3/1pkrp3/4Kp2/1PP5/P4P2/8 b - - d5d2 b3b4 c5c4 e6c6
8/ppp2R2/2nk1N2/3p4/3P3p/2P2NbP/PP2r1P1/6K1 b - - e2b2 f6e8 d6e6 f3g5
2k5/2b2rp1/p1p3pp/P7/R2PP1P1/3P3n/5K2/B4B2 w - - f2g2 f7f2 g2h3 f2h2
6k1/2q2pp1/2p4p/ppr1P3/8/P2Q1PbP/1PB3P1/3R3K b - - g3e5 d3d8 c7d8 d1d8
2rqrk2/3n1p2/p2bpn1Q/1b1pN3/1p1P4/6RP/PP2NPP1/1BB3K1 b - - f8e7 e5g6 f7g6 h6g7
8/pppQ4/8/1k1P4/1P1q4/P3n3/2P5/1K6 b - - b5a6 d7a4 a6b6 a4a5
8/p7/krQ4n/2Pp3p/3P4/3q2B1/PP4PP/6K1 w - - c5b6 d3d1 g3e1 d1e1
r1b1k2r/p1pp2pp/2p5/8/4P3/8/PqP3PP/RN1Q1BKR w kq - b1a3 b2b6 d1d4 b6d4
1rb2rk1/p4pbR/1p1p2P1/2pP4/5PP1/4qN1Q/PPK5/3n4 b - - d1f2 h7h8 g7h8 h3h7
8/8/7R/P2R2p1/7P/3p1P1K/5kr1/3b4 w - - d5d3 g5g4 f3g4 d1g4
2b3k1/2p4p/2Q1p1p1/3n4/3q4/6P1/P4R1P/6K1 b - - d5e3 c6e8 g8g7 e8f8
1kr1r3/4P1pp/pp3p2/P3n3/2p5/PKP3P1/4R2P/4R1B1 w - - b3b4 e5d3 b4a4 b6b5
5r1k/p1pR3p/6p1/4q3/6Q1/2P2r1P/P3N3/6RK w - - g4d4 f3h3 h1g2 h3h2
6k1/ppp2ppp/8/2P5/1P4rP/P2q1P2/3Pn1K1/1R1QR3 w - - f3g4 d3g3 g2f1 g3f3
5rk1/p5pp/1p6/2NP3q/3p2n1/5NQ1/PP4P1/R1B1r1K1 w - - f3e1 h5h1 g1h1 f8f1
rnbq3r/ppp3k1/6p1/2bpPp2/8/2PB4/PPQN2PP/R1B2RK1 w - - g1h1 h8h2 h1h2 d8h4
r5k1/p2p1ppp/1p6/2rbP3/1K3P2/P5P1/1P5P/R4BR1 w - - f1g2 a7a5 b4a4 b6b5
8/6kr/2Q3p1/3p4/4b1P1/2P2r1P/PP3P1K/5R2 w - - c6d6 f3h3 h2g1 h3h1
r1b2r1k/bpp3p1/p2p3p/6PQ/1Pq5/P4n1P/RB3PK1/1B3R2 b - - f3g5 h5h6 h8g8 h6g7
8/5pkp/1P3p2/8/3p1Q2/5qP1/P2r1p1P/5RK1 w - - f1f2 d2d1 f2f1 d1f1
2r1r1k1/5pp1/Q1b4p/8/P6q/2N1Pn2/1PB2PPP/R4RK1 w - - g2f3 h4g5 g1h1 c6f3
8/4kprp/1p2pN2/7R/2q5/4P3/4nPPP/3Q3K b - - e7f6 d1d8 f6g6 d8g5
r4r1k/4N1pp/2pn4/3p3P/5N2/1B2P3/1pP1K3/7R b - - d6e4 f4g6 h7g6 h5g6
r4rk1/5p2/p1qp1Rp1/1pp3Nn/P7/1PQ5/1BP3bP/R5K1 b - - b5b4 f6g6 f7g6 c3h8
2rk1b1r/pQpb2pp/3pB3/5P2/6nq/8/PPP2PPP/RNB1R1K1 w - - e6d7 h4f2 g1h1 f2e1
1kr5/pp1Q2qp/6r1/1N6/8/P7/1P3PPb/3RRK2 b - - g6g2 d7c8 b8c8 e1e8
2k4r/p2p1ppp/1p6/1B1N4/4rB2/P4b2/2P2P1P/2R3K1 b - - h8e8 b5a6 c8d8 f4c7
7k/p6p/7N/r5P1/7P/8/P3Rb2/7K b - - f2h4 e2e8 h8g7 e8g8
r3R2k/ppp3np/2n3pN/3Q4/5q2/2P5/PP3PP1/4R2K b - - a8e8 e1e8 g7e8 d5g8
3r2k1/1b4bp/p6q/1p6/8/1NP1p1NP/PP2Q1P1/4R2K w - - e2e3 h6h3 h1g1 h3g2
1r1q1rk1/2R2R2/6pp/1ppB1Q1b/2P5/1P1P2P1/5P2/6K1 b - - g6f5 f7g7 g8h8 g7h7
6k1/3q1p1p/5RPQ/3br3/p3p3/P2rP2P/6B1/5RK1 b - - h7g6 f6g6 f7g6 f1f8
7r/pp4R1/3N2R1/2pp1k2/P4b2/1P1P1p1r/2P2K2/8 b - - f5e5 g7e7 e5d4 d6b5
q5k1/P2bQpb1/1p5r/1N6/2P3p1/4P1n1/1P3P2/R1R2BK1 w - - f1g2 h6h1 g2h1 a8h1
r4n1r/5Pbk/1q1p2p1/p1pP2PQ/2B2P1N/2P5/1P4P1/R4RK1 b - - g6h5 c4d3 f8g6 d3g6
q4r1k/4Q1pp/r3B3/1p1pNp2/b2Pn3/2p1P1P1/6PP/R4RK1 b - - a6a7 e5g6 h7g6 e7h4
5rk1/2p2p1r/2P2Qp1/pN1P4/P3PRp1/4q3/5RP1/6K1 w - - g2g3 e3e1 f2f1 e1g3
7k/p5Rp/1r3bpB/2p1P3/2Pp3q/8/Pr4PP/2Q1R1K1 w - - e5f6 h4f2 g1h1 f2g2
r1bq1rk1/ppp1p1bp/4p1p1/6N1/2P3B1/2Nn4/PP3PPP/R1BQK2R w KQ - e1e2 f8f2 e2e3 d8d4
r6r/ppRbB2k/3q2pp/3Np3/3b2p1/1B6/PP4PP/5R1K b - - d6c7 f1f7 h7g8 d5f6
2r3rk/p1q2ppp/3p1n2/1p3QRN/3P4/5P2/PP3P1P/1K4R1 b - - f6h5 f5h7 h8h7 g5h5
r4r1k/2q3p1/1p2P1np/pPbb1pNQ/8/P5N1/1B3PPP/4R1K1 b - - g6f4 h5h6 h8g8 h6h7
4r1k1/p4n1p/4p3/1b3pp1/1P6/PBb1KN2/5PPP/3R3R w - - d1c1 f5f4 e3e4 f7d6
5r1k/2p3pp/p7/1p3p2/1P2p2q/P3Qr1P/B4PRK/5R2 w - - e3g5 f3h3 h2g1 h3h1
1B1Rr1k1/2P2pp1/8/7p/2p3b1/4q3/1Q1R3P/4K3 w - - e1f1 g4h3 d2g2 e3e1
r4r2/pR6/3p4/2b3Bp/NkB1P1bP/1P4p1/P5P1/n6K b - - b4a3 g5c1 a3a2 a4c3
8/1p3p2/p1q2kp1/P4r1p/1P1Q4/2P4P/5P2/R5K1 b - - f6g5 h3h4 g5h6 d4h8
4r1rk/pp3ppp/2q2B2/2pbpR2/7Q/2PP2R1/P1P3PP/6K1 b - - g7f6 h4h7 h8h7 f5h5
3qkb2/p2bp2r/2np2P1/3Q2p1/1p6/1P6/P1P4P/3R1RK1 b - - h7g7 d5f7 g7f7 g6f7
3r2rk/pp3p1p/3q1p2/3pn3/3Q3N/1PP5/P4PPP/R4RK1 w - - h4f5 e5f3 g1h1 d6h2
r2qrnk1/1pp1nR1p/p5pQ/3pP1N1/3P4/3b3P/PPP1N1P1/R5K1 b - - e7f5 f7f8 e8f8 h6h7
Q7/pp2kp1B/3p4/8/1PP1Np2/P2K1qp1/8/8 w - - d3d4 f3e3 d4d5 e3d3
r2r1k2/5pp1/2QR3p/p1p2N1P/1p6/4P3/Pq3PP1/6K1 b - - d8d6 c6a8 d6d8 a8d8
r5k1/2q1r1p1/p2bpn1p/3p4/P3n3/2P4P/2QN1PP1/R1B1RBK1 w - - c1a3 d6h2 g1h1 e4f2
r2rR3/p3kp2/1p2bNp1/4Q3/2p5/7P/5PP1/6K1 b - - d8e8 f6d5 e7f8 e5h8
b1q5/p3R1Bk/1p3r2/2n3pp/3N1p2/2P1Q2P/PP4P1/4R2K w - - e3e5 c8h3 h1g1 h3g2
r2qk2r/pbpn2pp/1p2pn2/8/3P4/BPbBPN2/P1Q2PPP/5RK1 b kq - b7f3 d3g6 h7g6 c2g6
4rrk1/ppR1QBpp/1q1n4/8/8/5P2/P4P1P/4R1K1 b - - f8f7 e7f7 d6f7 e1e8
2k2b1r/1p1b2pp/1B1RQp2/8/8/5p2/1PP2PPP/qNK5 b - - a1a4 e6e8 d7e8 d6d8
6k1/1p2pp1p/pr1p2p1/1q6/3QPPP1/PrPR3P/KP6/1R6 w - - d3d2 b3a3 a2a3 b5b3
rqb2k1r/pp3pb1/4B1pp/1NnQ4/8/5NP1/PPP2P1P/2KRR3 b - - c5e6 d5d8 e6d8 d1d8
4B3/8/5kp1/4p3/4PpKP/3n1P2/8/8 w - - h4h5 d3f2 g4h4 g6g5
2rq3k/5Qp1/p3p3/1p1nN1b1/8/2P4R/PP3P1P/6K1 b - - g5h6 h3h6 g7h6 e5g6
r6r/5kp1/p4p2/5n2/pBp5/P1P2PKP/1P3P2/1R1R4 w - - g3g4 h8h4 g4f5 g7g6
5Q2/r5pk/4P2p/1p6/4bP2/2B1q2P/1P4P1/5R1K w - - e6e7 e3h3 h1g1 h3g2
r6r/1p3k2/2p1b2b/p2pPp2/P4P1q/7B/1PPQN1RK/3R4 w - - d1g1 h4h3 h2h3 h6f4
r4rk1/1b1q2b1/p1np1NQ1/1p4N1/3P1p2/2P5/PP3PP1/R3K2R b KQ - f8f6 h1h8 g8h8 g6h7
2r3rk/1b3p1p/p2q1PpQ/4p3/P2p4/R7/1PP3PP/2B2RK1 b - - c8c2 h6h7 h8h7 a3h3
r3k2r/ppp5/3p4/2bNp1q1/2B1P1Q1/3P2Pp/PPP1nP2/R4RK1 w kq - g4e2 g5g3 g1h1 g3g2
6k1/5pp1/1Pp4p/2R5/1QP1b3/4B2P/4KP2/3r2r1 w - - f2f3 e4d3 e2f2 d1f1
3r1rk1/pp5p/2p1q3/8/4N3/2Q3Pn/PPP3KP/R6R w - - c3b3 d8d2 e4d2 f8f2
r3k2r/p1q2pp1/bp2p1p1/3pn3/3N4/P1B5/1PP2PPP/R2QR1K1 w kq - d4e6 e5f3 d1f3 c7h2
8/p3qB1k/5R2/3pP2P/2pn4/2p5/P1P2K2/6R1 b - - e7e5 f7g8 h7h8 f6h6
8/8/p4pk1/1ppQ2b1/7P/P5RK/1P6/5q2 w - - h3g4 f6f5 d5f5 f1f5
r2q1bkr/pp4p1/2p3Bp/3nn1pP/4Q3/6N1/PPP2PP1/R1B1K2R b KQ - e5g6 e4e6 g8h7 h5g6
1q3k1r/R3n1p1/3pQ2p/1B3p2/4p3/2P1P3/1P1r2PP/5RK1 b - - b8a7 f1f5 e7f5 e6e8
r6k/p2q2bp/2p5/2PpB3/3PbQp1/1B5P/PP6/5RK1 b - - g4h3 f4f8 a8f8 f1f8
8/6pk/7p/1R6/8/KP1PR3/2r4r/8 w - - b3b4 c2c3 a3a4 h2a2
8/2k2pp1/P1r1p2p/1K1pP3/R4PP1/R6P/8/2r5 w - - a6a7 c6b6 b5a5 c1c5
r6k/pp3rpp/8/8/3pq3/1BB1NpQ1/P2P3P/5KRR w - - c3d4 e4d3 f1e1 d3e2
r3Rrk1/3p1P1p/p1b3p1/1p4B1/2p5/2P5/PP2Q1q1/2K5 b - - g8f7 e2e7 f7g8 e7f8
5rk1/3R2pp/p3R3/1pP4P/1P2N3/P3n1PK/8/5r2 w - - h3h4 f1h1 h4g5 f8f5
8/1b3rk1/3b2pp/p4q2/3PN3/2N4P/6P1/2QR3K w - - e4d6 f5h3 h1g1 h3g2
6k1/2qN2pp/p3p3/3R1r2/1p4Q1/5p1P/Pbn2PP1/5BK1 b - - f5d5 g4e6 g8h8 e6e8
4r3/R7/1p6/8/3P2k1/2P2bB1/PP3PrP/3R1K2 w - - d1d3 g2g1 f1g1 e8e1
6k1/6b1/b3p3/3pNp1p/1q1P1P2/1P4Q1/P4K1P/2R5 w - - c1g1 b4d2 f2f3 d2e2
8/1pQ2Bpk/1Pp3p1/2Pp3p/3Pn2P/5qBK/8/8 w - - c7f4 e4f2 h3h2 f3h1
r1b1kq1r/1pN2p1n/3p2p1/p1pPb2p/PnP1PQ1B/6N1/1P2B1PP/R4RK1 b kq - e8d7 f4f7 f8f7 f1f7
k1q4r/pp4p1/2bQ1p2/2p1p1b1/6N1/2P4n/PP3PP1/3RRBK1 w - - g2h3 c8g4 h3g4 h8h1
8/p7/7p/5K1k/p7/2B5/1P2p1P1/3b4 b - - h5h4 c3e1 h4h5 g2g4
3k3r/1Bp4p/p2bQpq1/1p6/5P2/8/P5PP/3R2K1 b - - h8e8 d1d6 c7d6 e6d6
3k4/p2b3P/1p4p1/3pQ3/2pP1P1q/2P5/PPB2KP1/8 w - - f2f3 d7g4 f3e3 h4e1
r2r4/1pp1Np1k/1b4PB/1b2p3/p3P2P/2P5/qPB2P2/4K1R1 b - - h7h6 e7f5 h6h5 g1g5
2k4r/1pp2Q2/p3p1p1/8/8/3q3r/PP3RP1/4R2K w - - g2h3 d3h3 f2h2 h3h2
6rk/3N1R2/2p2p2/2Pp4/1P2p3/4P1br/5P2/5RK1 w - - d7f6 g3h2 g1h1 h2e5
3Q4/8/p2B4/2p5/2Pp3p/P4kpp/7K/4r3 w - - d6g3 h4g3 h2h3 e1h1
r1b2rk1/4pP1p/2pp4/4b3/2B5/pPqQ4/P1P2PP1/2KR3R b - - f8f7 d3h7 g8f8 h7f7
bk5r/2qn3r/1pP3p1/1QP1p3/P7/6P1/5PB1/R3R1K1 w - - c6d7 h7h1 g2h1 h8h1
1r6/5pp1/p3P3/3R1k2/Pr3P2/7P/8/3R2K1 b - - f5e6 d5e5 e6f6 d1d6
3r1rk1/ppp2ppp/1b6/2q5/N1B2Bn1/5n2/PP3PPP/R1Q1R1K1 w - - g2f3 c5f2 g1h1 f2f3
4k3/R1R2p2/6p1/4n1b1/5P1r/7N/P3N1P1/3r2K1 w - - g1h2 e5g4 h2g3 d1d3
7R/5pk1/5qp1/p7/2r5/P7/1P1Q4/K3R3 b - - g7h8 d2h6 h8g8 e1e8
7k/1qp1Q3/2N4p/8/1P2n3/2P1p2P/3P4/2B2K2 w - - c6e5 e4g3 f1e1 b7h1
r2qr1k1/4bppp/3p2P1/2pn3P/Np2p1Q1/PP1bB3/5P1N/R3K1R1 b Q - d5e3 g6h7 g8h7 g4g7
r5k1/2p3pp/1p6/pP3Q2/P1Pq4/7P/5RP1/6K1 b - - a8e8 f5f7 g8h8 f7e8
4Q3/p1p3k1/1p1p1qpp/2nP4/1PP5/6P1/PKB4P/8 w - - b2a3 f6c3 c2b3 c3c1
6k1/6q1/Q4R2/1pp4p/3p3N/2PP2Pn/PP5P/4r2K w - - h1g2 e1g1 g2h3 g7g4
qk3r2/2p3pp/1b6/PQ6/P7/B1N1p3/2Pr1nPP/R4RK1 w - - a3f8 f2h3 g2h3 a8g2
6rk/pR1r3p/P1ppq3/4pp2/2p4Q/7R/6PP/6K1 b - - c4c3 h4h7 d7h7 h3h7
6k1/pp1r1rb1/2p1P1q1/3p1bP1/4pP1Q/1PB1P3/P6R/2R3K1 b - - f5e6 h4h8 g7h8 h2h8
3rr1k1/pp3ppp/8/6q1/3P1N2/1PP2nn1/P1Q4P/R1B2RK1 w - - f1f3 g3e2 g1f1 g5g1
7k/5Q2/p3p3/2p1P1P1/3Pr3/2P5/P3KR1P/2q5 w - - e2d3 e4e3 d3c4 c1c3
r5k1/pQ3bpp/1n3p2/4p2q/5N2/1BP5/PP3PPP/4R1K1 b - - e5f4 b7a8 b6a8 e1e8
2R5/pp1n1kpQ/1b6/3p4/5P2/3Bn1P1/P6P/q4N1K b - - e3f1 h7g6 f7e7 c8e8
2r4k/1b3R1p/p3r1pN/6B1/Pp2n1Q1/7P/1Pq3P1/R5K1 b - - e4g5 g4d4 e6e5 d4e5
8/7p/4p1p1/4P3/6Pk/6QP/4p2K/3q4 b - - h4g5 g3e3 g5h4 e3h6
1R6/p3nk2/6pB/3nPp2/8/3P4/q1r3BP/4Q2K b - - c2g2 e5e6 f7f6 b8f8
8/pp3k1p/2p2p2/3pnP1Q/4qB2/7K/P6P/8 b - - f7g7 f4h6 g7h8 h5e8
1rr1bbk1/4P1pp/p7/3N4/2pB4/P2n2qP/1PR1B1P1/5R1K b - - f8e7 d5e7 g8h8 f1f8`.split('\n'),
  fork: `8/8/6p1/3pk3/2r3Pp/1RP2P1P/5K2/8 w - - f2e3 c4c3 b3c3 d5d4 e3f2 d4c3
2k3r1/ppp4p/1bn5/5Nq1/3PP3/1Q4P1/PP5P/R6K b - - c6d4 b3g8 g5g8 f5e7 c8b8 e7g8
4r1k1/ppp2ppp/2n3r1/3p4/3P3n/2P1BP1P/PP1N1P1K/4R1R1 b - - g6f6 e3g5 f6e6 e1e6 e8e6 g5h4
q3r1k1/5ppp/p7/1pn1P3/2pR4/2Q5/PPB2PbP/3R2K1 w - - d4g4 g2f3 g4h4 f3d1 c2h7 g8f8
5rk1/b2q2pp/2p5/N5Bn/P2p1P2/6P1/2Q4P/1R5K w - - b1b7 d7d5 c2g2 d5a5
4q1k1/5pbp/prnP2p1/3N1b2/5B2/Q5P1/1P4BP/R5K1 b - - g7b2 a3b2 b6b2 d5f6 g8h8 f6e8 b2g2 g1g2
2kr3r/pppqn1pp/5p2/2bp4/1P6/P1N2Q2/2PB1PPP/R3R1K1 b - - c5d4 e1e7 d7e7 f3g4 c8b8 g4d4
1k1r1b2/pp3p2/r6p/1Q1pq3/2nNp3/4P2B/1PP2PPP/1K1R2R1 b - - f7f5 b5a6 b7a6 d4c6 b8c7 c6e5
r7/1pk1r2p/1npq1p2/Q4R2/2PP2B1/7P/PK6/3R4 w - - c4c5 d6h2 d1d2 h2d2 a5d2 b6c4 b2c3 c4d2
2r3k1/p3rpp1/bp1bp2p/3pN1q1/P2P4/2P2RN1/1P3PPP/R3Q1K1 b - - f7f6 h2h4 g5h4 e5g6 h4g4 g6e7
r2q1rk1/5pp1/5nnp/1p2pN2/p1bP4/2P1PN1P/1PB3P1/R2Q1RK1 w - - c2d3 c4d3 d1d3 e5e4 d3e2 e4f3
r4rk1/pb1Q1ppp/1pn5/8/1q6/5N2/4BPPP/2R1R1K1 b - - b4e7 d7e7 c6e7 c1c7 b7f3 e2f3
r6r/p2p1pkp/1pn1p1p1/4PPq1/4B1Pn/B1P5/P1P4P/R2Q1RK1 w - - f5e6 g5e3 f1f2 e3e4 f2f7 g7g8
2r3k1/1QB1bppp/1p6/3pPb2/1P2n3/2PqPN2/P4PPP/RN2K2R w KQ - b7b6 e4c3 b1c3 d3c3 f3d2 c3a1
6k1/pp2r1pp/2ppP2q/5Q2/8/2P5/PP4PP/4R1K1 b - - h6d2 e1f1 h7h5 f5f8 g8h7 f8e7
4rknr/pp3p2/3P1b1p/n4b2/5Bp1/2N2pP1/PPP4P/R2Q2K1 b - - e8d8 d1d5 f5e6 d5a5
r6r/pb1pkppp/1p2p3/1N2q3/4B3/8/P3Q1PP/2R2R1K b - - e5e4 f1f7 e7f7 b5d6 f7e7 d6e4
3N2k1/3n4/p5rp/3P1p2/P1p2P2/6rP/3Q2P1/6K1 w - - d5d6 g3g2 d2g2 g6g2 g1g2 c4c3
3r3k/1Qp3p1/p4q1p/8/3n4/5N2/PPP2PPP/2K1R3 w - - f3d4 f6d4 a2a3 d4d2 c1b1 d2e1
6r1/7n/5n2/1kpPpP2/4P3/R3BKN1/2P5/8 w - - a3c3 g8g3 f3g3 f6e4 g3f3 e4c3
4r1k1/pp4pp/3B4/2P1N3/2pqb2Q/8/PP2nPPP/4R2K w - - h4h5 e4g2 h1g2 e2f4 g2f1 f4h5
5rk1/pp3pp1/7p/4N3/1P2n3/P2RP1Pb/2r1BP1P/3R2K1 w - - e2g4 e4f2 g4h3 f2h3
r1bqkbnr/pp3ppp/2n5/1Bp5/3p4/3P1N2/PPP2PPP/RNBQK2R w KQkq - f3e5 d8a5 b1c3 d4c3 b5c6 b7c6
3r1r2/pp2pp1p/2p2k2/4nP2/3R4/P1P1KP1P/BP6/1R6 b - - f6f5 d4f4 f5g5 b1g1 g5h5 f4f5 h5h6 f5e5
5rk1/2p3p1/pbp1qp1p/8/1P6/PP4QP/1B1P1PP1/3R2K1 w - - d2d4 e6e2 d1b1 e2c2 b1e1 c2b2
2r2rk1/p1pq2pp/1pN1bp2/nR1P4/5B2/P1PQ4/5PPP/3R2K1 b - - e6f5 d3f5 d7f5 c6e7 g8f7 e7f5
r2qr1k1/5p1p/p5p1/1p1n2N1/2pQNP2/P2nP2P/3P2P1/3R1RK1 b - - f7f5 d4d5 d8d5 e4f6 g8g7 f6d5
r2q1rk1/1b5p/p2p1p1b/1p3Q2/3NPp2/1P6/PP3PPP/R3R1K1 b - - b7c8 f5d5 g8h8 d5a8
6k1/1q3p2/p3pQp1/4P3/2pb4/P4P1P/2R4K/8 w - - c2c4 b7b2 h2g3 d4e5 f6e5 b2e5
r4b1r/ppk1pQ2/n1p1Pp1p/3p4/7P/2N2R2/PPP5/2qR1KN1 b - - c1c2 c3d5 c6d5 f3c3 c2c3 b2c3
8/pR3k1p/2p2N2/2r1n1K1/5P2/8/8/8 b - - f7e6 f4f5 e6d6 f6e4 d6d5 e4c5
r4r2/p3pPk1/3p1n2/2p2qNp/2P3bP/1P4Q1/P4PP1/R4RK1 b - - f6e4 g5e4 f5e4 f2f3 e4g6 f3g4
3q1rk1/r1p3pp/pp2ppn1/8/3N4/2P1Q3/PP3PPP/R4RK1 b - - d8e7 d4c6 e7d7 c6a7
2b2rk1/1p1ppp1p/4n1P1/1q6/1P6/2Q3P1/r2NP1R1/5RNK b - - f7g6 f1f8 e6f8 c3b3 f8e6 b3a2
8/5nK1/1R6/p4k2/8/5P2/r7/8 b - - f7e5 b6f6 f5g5 f3f4 g5g4 f4e5 a2e2 e5e6
r4rk1/pp1q1pbp/2n3p1/4p3/2BP2n1/P1N1BN2/1P3PK1/R2Q3R w - - d4e5 g4e3 f2e3 d7g4 g2f2 g4c4
r1q1r2k/3n3p/3N2p1/p1p1R3/1p3NP1/2Q4P/PP3P2/2KR4 b - - b4c3 e5e8 c8e8 d6e8
7r/pb3k1r/1p2p1pq/4PpR1/2PP4/Q5RP/P1B4K/8 b - - f5f4 c2g6 h6g6 g5g6 f4g3 g6g3
1k2r3/2pR4/p1p2pn1/6pp/4P3/2P5/PP3K1P/4R3 w - - d7f7 g6e5 f7h7 e5d3 f2f1 d3e1
2Q5/5pk1/4r1p1/1p3q1p/pP3P2/P1p1P2P/3r2P1/4RRK1 b - - c3c2 c8c3 f5f6 c3d2
rnbqkb1r/pp3p1p/2p1pnp1/3p4/2PP4/1P2P3/PB3PPP/RN1QKBNR w KQkq - b2a3 f8a3 b1a3 d8a5 d1d2 a5a3
1r3rk1/p4ppp/8/1ppPb3/4N1B1/PP2P1PP/2Q2P1q/4RK2 b - - c5c4 e4g5 g7g6 g5f3 h2h1 f1e2
1k6/1pn4p/2B2qp1/2P1rp2/3N1Q2/4P1P1/5P1P/6K1 b - - b7c6 f4e5 f6e5 d4c6 b8c8 c6e5
r1b1kbnr/pp2pp1p/2n3p1/8/2Bpq3/N1P1BN2/PP3PPP/R2QK2R b KQkq - d4e3 c4f7 e8f7 f3g5 f7g7 g5e4
6k1/p2ppp2/2p5/4PpP1/3n4/3P2N1/1r6/3Q2K1 w - - d1a1 d4f3 g1f1 b2b1 a1b1 f3d2 f1e1 d2b1
8/pp1k1p1p/2n3p1/3p1qn1/3P4/N1P1RP2/PP5Q/5K2 w - - a3b5 f5b1 f1f2 b1b2 e3e2 b2b5
8/3kpp1Q/p2p1b2/3B4/8/3rqP2/P2N4/1R1K4 w - - h7f5 e7e6 d5e6 f7e6 f5h7 f6e7
8/4q2p/5n1k/4p1p1/2p2n2/P1N1QP2/1r3P2/4RKR1 w - - e3e5 b2f2 f1f2 f4d3 f2g2 d3e5
8/2Q2rkp/p5p1/2p2q2/1pPn4/1P6/P2R1PPP/5BK1 w - - c7b8 d4f3 g2f3 f5g5 b8g3 g5d2
2r1k3/q3bpp1/2n1p1p1/ppNpP2r/1PnP4/P2QBN1P/5PP1/R3R1K1 b - - a5a4 c5e6 f7e6 d3g6 e8d7 g6h5
r5k1/1bpn1qp1/1p3rNp/p2p1B1Q/P2P4/2P1P3/5PPP/R4RK1 b - - f6f5 h5f5 f7f5 g6e7 g8f7 e7f5
r6r/2pqkp2/3p1pnp/p1bPp3/4P3/2P2QP1/NPKRNP1P/7R w - - h1b1 d7a4 b2b3 a4a2 b1b2 a2a3
4r1k1/3qrpbp/8/ppp4Q/3p3P/P2PnRB1/BPPN2P1/6K1 b - - d7g4 a2f7 g8h8 f7e8 g4h5 e8h5
8/1p1R2pk/7p/5p2/3n1P2/P3Q1P1/1Pq3KP/8 w - - e3f2 c2c6 g2g1 c6d7
1r6/6p1/5p1p/r1kp4/Pp3q2/2pR3P/2Q2PP1/3R2K1 b - - b8d8 d3c3 b4c3 c2c3 c5d6 c3a5
r2q1r1k/1p2b1p1/p1p2pbp/8/1P1Q1N2/P6P/1B3PP1/R4RK1 b - - d8d4 f4g6 h8h7 g6f8 a8f8 b2d4
3R4/1q3p1k/p1b1r1pp/5Q2/1P3P2/5B2/P5PP/6K1 w - - f3c6 b7b6 f5c5 b6d8
3r1rk1/pp3ppp/q1n1bn2/8/8/1P2BNP1/P1Q1PKBP/RN3R2 w - - b1c3 f6g4 f2g1 g4e3 c2e4 e3f1
r3r3/3kp2p/p1p1R1p1/3p4/N2b4/6P1/PP3PP1/4R1K1 b - - d4f6 a4b6 d7c7 b6a8
r7/1pknb3/2p2p1n/p3p1pp/2N1P3/P1N2P2/1PP2BPP/2KR4 b - - b7b5 d1d7 c7d7 c4b6 d7e6 b6a8
r4rk1/ppp2p1p/3q2p1/3np3/4N3/2PQ4/P1P2PPP/R4RK1 b - - d6e6 d3d5 e6d5 e4f6 g8g7 f6d5
2kr3r/1p1b1ppp/2p1pb2/p1P5/qP1P2P1/P2R2Q1/3N1P1P/1K5R b - - a5b4 d2c4 b7b5 c4b6 c8b7 b6a4
r1q1k2r/p4ppp/3Q4/4pb2/3P4/1PN3P1/PBn1NP1P/5K1R b kq - c2d4 d6e5 c8e6 e5d4
r4k2/3R1ppp/1Bp3b1/8/8/PBb2P1P/6P1/6K1 b - - a8a3 b6c5 f8e8 d7e7 e8d8 c5a3
6k1/1p4pp/p1p5/P3p3/4P2P/1P2NrP1/2Pr1P2/5RK1 b - - g8f7 e3c4 d2c2 c4e5 f7e7 e5f3
8/4k3/8/3R4/1PpB1r2/2Pb4/8/6K1 w - - g1g2 d3e4 g2g3 f4f3 g3g4 e4d5
r5k1/1ppnq2p/3p2p1/3P1p2/1nPQ1P2/1PN2B1P/5KP1/5R2 w - - f1e1 e7e1 f2e1 b4c2 e1d2 c2d4
r2qr1k1/1bp2pp1/p1n1pn1p/1p2N3/1bpPN3/4P3/PPQB1PPP/1BR2RK1 b - - b4d2 e4f6 d8f6 c2h7 g8f8 e5d7 f8e7 d7f6
3rr1k1/1p1b1ppp/8/p1q1p3/P2n4/1P1P1NP1/4PPBP/R2Q1RK1 w - - a1c1 c5c1 d1c1 d4e2 g1h1 e2c1
3rk3/1p3p2/p5p1/2P1nQ2/1P2P2r/P1P5/3N1RBq/R4K2 w - - f5f6 d8d2 f2d2 h4f4 f6f4 h2f4
8/1Q2b2R/p1p2q2/3kp3/6P1/P7/1PP3r1/1K6 b - - g2g4 b7d7 e7d6 d7g4 f6f1 b1a2 f1c4 g4c4
r2qkn2/1p3p2/2b3r1/p2NQ1p1/P3P1P1/1P3P2/2P5/R2R3K b q - g6e6 d5c7 d8c7 e5c7
3r2rk/ppq2p1p/2p1p1b1/8/3b3P/1B3QN1/PPP2P2/2KR3R b - - h7h5 d1d4 d8d4 f3f6 h8h7 f6d4
1k5r/pp2B1p1/1qr3b1/6P1/4p1B1/1P1p2K1/P1P3Q1/2R2R2 w - - f1f8 h8f8 e7f8 b6e3 g3h4 e3c1
1k1r4/ppp5/8/5Q1p/3q2n1/2N5/PPP3PP/4R2K w - - e1f1 g4e3 f5f2 e3f1
r1q1k2r/3n1pp1/p2R3p/3Q4/4PP2/4B3/PPP3PP/6K1 b kq - a8b8 d6d7 c8d7 d5e5 d7e7 e5b8
2r1r1k1/6b1/pp2N1Q1/8/2P5/1P6/q4PP1/3R2K1 b - - e8e7 e6g7 e7g7 g6e6 g7f7 e6c8
r3k2r/pbpnqppp/1p1p1n2/4p3/2P1P3/1PP3PP/P3NPB1/R1BQ1RK1 b kq - b7e4 g2e4 f6e4 d1d5 e8g8 d5e4
r1b1k2r/p1q1bppp/Np3n2/3p4/1P1B4/P7/2P2PPP/R1Q1KB1R b KQkq - c7c6 f1b5 c6b5 a6c7 e8f8 c7b5
3r1qk1/pb1r1pp1/1ppNp1np/4P3/2B1PPQ1/6R1/PP4PP/5RK1 w - - d6f7 f8c5 g1h1 c5c4
2r3k1/p4ppp/1p6/8/1Q1Pp3/Pr1qP2P/R4PP1/5RK1 w - - b4e7 b3b1 f1b1 d3b1 g1h2 b1a2
4r1k1/5ppp/pB6/P1Q5/7b/2P4P/4q1P1/3R2K1 w - - c5d4 h4f2 d4f2 e2d1
r1bqr2k/1p1ppQ1p/p5p1/2P3b1/2B1R2P/2P5/PP3PP1/4R1K1 b - - g5f6 f7f6 e7f6 e4e8 d8e8 e1e8
8/4R2k/5Bp1/1p1b4/p5rP/P7/7K/8 b - - h7h6 f6g5 g4g5 h4g5 h6g5 e7e5 g5f4 e5d5
1r4k1/rP3ppp/2p1p3/3pN3/3Pn3/P2KP3/6PP/RR6 b - - c6c5 e5c6 a7b7 c6b8 c5c4 d3c2
8/8/5p2/8/4Pk2/3Pb3/1r2B3/R3K3 w - - a1a5 e3d2 e1d1 d2a5
5r1k/p1p1rpp1/1p1p3p/3PpQ2/2P1P2P/3P2R1/P1q3P1/5R1K b - - c2a2 g3g7 h8g7 f5f6 g7h7 f6e7
r2qk1nr/p1p2ppp/bp1pp3/n7/2PP1B2/2P1PN2/P3BPPP/R2QR1K1 b kq - a6c4 e2c4 a5c4 d1a4 d8d7 a4c4
r2r2k1/2q1bp1p/p3p1p1/1p6/3BR3/2P3PQ/PP3P1P/R5K1 w - - e4f4 e6e5 f4f7 g8f7
r4rk1/8/p1b1P1pp/1p3pq1/P7/3B3Q/2P3PP/4RRK1 w - - e1e3 c6g2 h3g2 g5e3
r3kbr1/pp3p1p/1qb2Qp1/4P3/1n1N4/2N1B3/PP3PPP/R3K2R w KQq - d4b5 b4c2 e1d2 c2e3
r1b3k1/ppp4p/6pb/3pQ3/3n4/3P1PNq/PPP2P1P/R4R1K b - - d4f3 e5d5 c8e6 d5f3
1k5r/1p3pp1/4p3/1Q4Bp/5PnP/4n1K1/PPR3P1/7r w - - g5e7 e3f5 b5f5 e6f5
4r1k1/pp3pp1/2p4p/2Pp4/3P2P1/1P3PQb/P2q3N/R5K1 w - - g3h3 d2d4 g1h1 d4a1
1r3rk1/5pp1/p2pn2p/1pp1p1q1/2B1PPP1/PPP3P1/7Q/3R1R1K b - - g5g4 c4e2 g4g6 f4f5 g6g5 f5e6
3r2k1/Q1p2pp1/p2p3p/4r3/4q3/1b6/4NBP1/2R2BK1 b - - c7c5 a7b6 d8e8 b6b3
6k1/pb3pbp/1p1Qp1p1/4P3/P1q5/4R3/1P1N1PPP/2r2NK1 b - - c4g4 d6b8 g7f8 b8b7
rn2r1k1/pp3p2/2pQ2bp/4P3/5Rq1/2PB4/PP4PP/R5K1 b - - g4d7 d3g6 d7d6 g6f7 g8h8 e5d6
8/2p5/5p1k/p7/P5Qn/2P5/4PP1q/1R3KNr w - - b1b8 h1g1 g4g1 h2h3 g1g2 h3g2
8/2K3B1/1P1nkp2/6p1/4p1P1/8/8/8 w - - g7f6 d6e8 c7d8 e8f6 b6b7 f6d7
r2qkb1r/pp3ppp/2n1pn2/2p5/2B2P2/2N2Q1P/PPPP2P1/R1B2RK1 w kq - f4f5 d8d4 g1h1 d4c4
r3kb1r/p1q1n2p/b1p2p2/2ppN2P/5B2/3P1NP1/PPP2P2/R3KQ1R b KQkq - f6e5 f4e5 c7a5 e5c3 a5a4 c3h8
3r1r1k/p2b1p1p/pb1Pp3/5p2/1P6/P1N2N1P/2P2PP1/R4RK1 w - - f3e5 b6d4 e5d7 d8d7 c3a4 d4a1
r3k2r/1p1b1ppp/p1nQ1n2/q1p5/4P3/2N5/PPPBBPPP/R3K2R w KQkq - c3d5 a5d2 e1d2 f6e4 d2c1 e4d6 d5c7 e8e7
5rk1/R1Q2p2/2p3p1/3p3p/1qnP1N2/4P1P1/5PP1/6K1 w - - f4g6 b4b1 g1h2 b1g6
1r3rk1/1p2Rppp/p1p2n2/8/2BP4/5P1P/PP3P2/4R1K1 b - - f8e8 c4f7 g8f8 f7e8
1R6/pp2qpbk/6pp/4p3/2B1P1b1/2N5/PPP3PP/1K5R w - - h1f1 e7c7 f1f7 c7b8
r1b2rk1/p4ppp/2p5/2Pp2n1/1q6/1P2P1P1/P2NNP1P/2RQ1RK1 w - - e2f4 b4d2 d1d2 g5f3 g1g2 f3d2
r5k1/3b1rPp/3p1q2/2p1pP2/P1P1P3/1p1P2QB/6RK/R7 b - - f7g7 g3g7 f6g7 g2g7 g8g7 f5f6 g7f6 h3d7
8/8/4Pk1K/2N5/1pP5/1P2P3/8/6r1 w - - h6h5 g1g5 h5h4 g5c5
2r3k1/p5p1/2q5/6B1/3n4/3Q3P/P1p2PP1/4RK2 w - - d3d4 c6b5 f1g1 b5g5
3q3k/5p1p/1p3nrP/p1p1PQ2/2P2Rp1/P5P1/3b2B1/3R2K1 w - - e5f6 d2e3 g1h2 d8d1 f5c8 g6g8
8/p2q1kp1/2p2n1p/n1p5/4NQ2/2r4P/P4PP1/4R1K1 b - - c3c4 e4d6 f7g6 d6c4 a5c4 f4c4
6R1/8/8/8/1P2q1KN/3kP3/8/2B5 w - - g4h5 e4h7 h5g5 h7g8
rnbqk2r/pp3ppp/8/3Pp3/1b6/8/P2BPPPP/R2QKBNR b KQkq - b8a6 d2b4 a6b4 d1a4 b4c6 d5c6
2k4r/1p4R1/p2p1n1P/4p1Q1/4P3/P7/KP6/5q2 b - - f6e4 g5g4 c8b8 g4e4
r5k1/p1q2r2/1p2Q2p/n5bN/2P5/B2PP1P1/P6K/7R b - - g8h7 e6e4 h7g8 e4a8
rnb1k2r/ppp1np1p/3b4/3P4/2B1Np1q/6p1/PPPP2PP/RNBQ1K1R b kq - c8g4 d1g4 h4g4 e4f6 e8f8 f6g4
6rk/p3q2p/6r1/1Q3p2/2pP1p2/P7/1P3RPP/2R3K1 w - - b5f5 g6g2 f2g2 e7e3 g1f1 e3c1
1k5r/5Q2/3p1Bp1/1pp5/p3b3/P6B/1Pq4P/5RK1 b - - h8h3 f7e8 b8a7 e8d7 e4b7 d7h3
r2qk1nr/ppp2ppp/1b4b1/3Pp3/4P1P1/7P/PP2BP2/RNBQ1RK1 b kq - g6e4 d1a4 c7c6 a4e4
r1bqk1nr/pp1pppbp/2n5/6B1/2Pp4/4PN2/PP3PPP/RN1QKB1R w KQkq - f3d4 d8a5 d1d2 a5g5
r5k1/5p2/2p4p/5q2/3PN1n1/6P1/4QPK1/1R6 b - - a8e8 e2g4 f5g4 e4f6 g8h8 f6g4`.split('\n'),
  pin: `r2qkb1r/1p3ppp/p1n1bn2/3p1PN1/8/2NQ4/PPP3PP/R1B1KB1R b KQkq - c6b4 d3e2 b4c2 e2c2
3r2k1/5pbp/p1p3p1/1rB5/3P4/1R2PP1P/P2K1P2/1R6 w - - a2a4 b5c5 b3b8 c5d5 b8d8 d5d8
6k1/2p2pp1/1pR3b1/p2Pq2p/4PrP1/4QP2/P6P/5R1K w - - f1g1 f4f3 e3f3 g6e4 f3e4 e5e4
5r1k/2q3pp/p3Q2n/2p2p2/2PbN2P/p2R1P2/B4P2/5RK1 w - - e4g5 c7g3 g1h1 g3h4 h1g2 h4g5
3r3r/2k2ppp/p1n1p3/8/PpR5/3P4/1P2NPPP/4R1K1 b - - d8d3 e1c1 d3d6 e2d4 d6d4 c4d4
q2r2k1/1Q3pp1/4p2p/2R1P3/3P4/7P/2P2PP1/rR4K1 w - - c5c7 d8b8 b7b8 a8b8 b1a1 b8c7
2r1k1r1/5p1p/2nB4/pp1RP3/2p5/8/P4PPP/4R1K1 w - - d5b5 c6d4 b5b7 d4f3 g1f1 f3e1
6k1/1bp2pp1/p6p/1p1q4/3P2Q1/7P/PP3PPK/R1B1r3 b - - d5c6 c1h6 c6g2 g4g2 b7g2 a1e1
3rr3/1p3Rpk/p3q2p/3pp3/4P2Q/1P6/1PP3PP/5RK1 b - - d5d4 f1f6 e6f7 f6f7
1r6/p2bp1Q1/1q1p2p1/3k2P1/3N3R/2p2P2/P1P5/3K4 w - - g7e7 b6b1 d1e2 b8e8 e7e8 d7e8
3r4/8/1p2rnB1/p3k1Pp/3p3P/P3p1K1/1P6/3RR3 w - - g5f6 d8g8 e1e3 d4e3
4k3/4n2p/PP4p1/4PpP1/r1B2P2/2K5/8/8 b - - e7c6 c4b5 a4a6 b5a6
r1bq1rk1/p1ppbpp1/1pnn3B/8/3P4/1BPQ1N2/PP3PPP/R3R1K1 b - - g7h6 d3g6 g8h8 g6h6
r3k2r/1p2bppp/2q1p3/p2p2P1/n1PP4/1B1RBQ1P/1P3P2/1K5R b kq - d5c4 f3c6 b7c6 b3a4
1r4k1/5pp1/Q1b1p2p/2q5/2P2n2/8/2B2P1P/R5K1 b - - b8a8 a6a8 c6a8 a1a8 c5f8 c2h7 g8h7 a8f8
3q2k1/pQ3ppp/1p6/r3p3/8/6PP/PP3P2/5RK1 b - - a5a2 f1c1 g7g6 c1c8 d8c8 b7c8
1brr2k1/np4q1/4pp2/7p/P2Pp1p1/B3PN1P/2R2PP1/1Q3RK1 w - - f3d2 g4h3 g2g3 b8g3 g1h1 g3h2
6k1/3P2pp/2q2p2/1pBb4/1P6/2P3Q1/6rP/R4K2 b - - c6d7 g3b8 g8f7 a1a7
8/5kp1/5p2/1P1q3p/rbrBR2Q/5P2/4RKPP/8 w - - b5b6 c4d4 e4d4 b4c5
2kr4/3bqp1Q/1ppp4/8/1b1NP3/5P2/PP4PP/R4RK1 w - - a2a3 b4c5 h7g7 e7e5 g7e5 d6e5
3r2k1/5p1p/BP4p1/P3b3/6P1/1q5P/R7/5Q1K w - - a2f2 d8d1 f1d1 b3d1
1r3rk1/p1p2qb1/7p/2P5/2nP1n2/P4NP1/2Q3K1/2B1R2R w - - c1f4 b8b2 c2b2 c4b2
N5kr/1p2pq1p/p2p2p1/P1p5/3bP1P1/2N4b/1PPP1R1P/R1BQ2K1 w - - d1e1 f7f3 e1e3 d4e3 d2e3 f3g4
r1bq1rk1/pp2b1pp/2n5/2p2p2/2P1N3/PP1PpN1P/1BQ3P1/R3KB1R w KQ - e4g3 e7h4 e1c1 h4g3
5rk1/6p1/1q1pr2p/1p1Q1p2/1P5N/P6P/6P1/3R3K b - - f8e8 d1e1 b6d4 d5d4 e6e1 h1h2
3rk3/4r3/4N2p/p7/8/P3R2P/6PK/8 b - - d8d6 e6g7 e8f8 e3e7
6k1/3q1ppp/pQ1p4/1p6/8/P4P2/2r3PP/3R1K2 b - - d6d5 d1d5 d7e8 d5d8 c2c8 d8e8
r3r1k1/p1p2ppp/2p5/3p4/3Q4/2P4P/Pq3P1P/R5RK b - - f7f6 d4f6 e8e7 f6e7
5rk1/3b1p2/pqr5/1p1Q4/3P3P/1PP2R2/P5P1/2R3K1 b - - c6d6 f3g3 d6g6 g3g6 b6g6 d5d7
3r4/2p1kp1Q/1p1pb3/5Bp1/p1P2n2/2q1R1B1/5PPK/8 b - - c3f6 g3f4 g5f4 e3e6 f6e6 f5e6
3r1rk1/pp3ppp/8/3Pq3/4N3/3Q2RP/P5P1/7K b - - d8d5 d3d5 e5d5 e4f6 g8h8 f6d5
r3n1k1/ppn2p1p/2pp2p1/7r/1PPQP1qN/P2P2P1/4N1KP/R4R2 w - - e2f4 h5h4 h2h3 g4g5
r7/p1p2k2/2p1br2/3pp1Q1/8/3P2RP/PPP2qP1/R6K b - - f7e7 g3f3 f2f3 g2f3
4r1k1/5pp1/5n1p/P5r1/7q/1QP1p1PP/1P3P2/R3RBK1 w - - g1h2 f6g4 h2g2 g4f2
4Q3/2p3pk/1p1r4/pP1Pp3/P3Pp1p/2N2b1q/5PRN/6RK w - - e8e5 d6g6 e5h5 f3h5
5qk1/5r2/p1p3Qp/3p1n2/3P4/2P3P1/PP2RP2/6K1 b - - f8g7 e2e8 f7f8 e8f8 g8f8 g6f5
5rk1/6pp/p2pp3/8/4N3/4B3/RP4q1/2KQ4 w - - e4d6 f8f1 d1f1 g2f1
2r1r1k1/1b1nR1b1/pn1P2p1/2p2pB1/1pP4P/3B1NK1/P4P2/4R3 b - - b7f3 e7e8 c8e8 e1e8 g7f8 g3f3
3r2k1/1b2qppp/p7/1p2p3/2p1P3/2P1BP2/PP2Q1PP/3R1K2 b - - g8f8 e3c5 e7c5 d1d8
r1bqk2r/pp2ppbp/3P1np1/2p5/5B2/2Q5/PPP3PP/2KR1BNR b kq - c8g4 f1b5 e8f8 d6e7 d8e7 f4d6
r3k2r/1pqb1p2/p1n1p3/2p2N1p/P5p1/3P2P1/BbP2PPN/1R1QR1K1 b kq - b2f6 b1b7 c7b7 f5d6 e8e7 d6b7
2k4r/ppp2ppp/2r5/3b1q2/1Q6/8/PPP1BPPP/R3K2R b KQ - c6c2 e2g4 h8e8 e1d1 d5e6 g4f5
r2q3r/pp2kpBp/1b2p3/1B1p1b2/5P2/5Q2/PPP3PP/RN5K b - - h8g8 f3a3 d8d6 g7f6 e7f6 a3d6
8/pb3Qbk/3q2pp/1P6/3ppN1P/6B1/1P4P1/6K1 b - - d4d3 f4e6 d6e6 f7e6
8/p1k1bn1p/1ppr1pp1/4p3/1PPNP3/P4PBP/2K3P1/3R4 b - - e5d4 c4c5 b6c5 b4c5
r4rk1/1p3pR1/p1np1q1p/4p3/2B5/P3BP1P/1PPQK3/R7 b - - f6g7 a1g1 g7g1 e3g1
3r3k/p6p/6p1/R2P1p2/4q3/6P1/P2Q2KP/8 w - - g2f2 d8c8 d5d6 c8c2
5rk1/2p2pp1/p7/7r/3qPQ1p/3P1PnP/PPPB1R2/R5K1 w - - d2c3 g3e2 g1f1 d4f2 f1f2 e2f4
2r5/3k2p1/p2p4/1pqR2b1/2n1Bp2/P7/1PP1Q1PP/2K4R b - - c5d5 e2g4 d5e6 e4f5 c8c5 f5e6
r3r3/3n1k1p/3q2b1/p1p1N3/Pp1P2Q1/8/1P4PP/4RRK1 b - - f7g7 f1f7 g7g8 f7d7
r5k1/pp3ppp/1b3n2/3pq3/8/1NP4b/PPB2PP1/R2Q1RK1 w - - g2h3 e5g3 g1h1 g3h3
6k1/pbp1nr1p/1p4pQ/4P3/3Pq3/6R1/PP1KNPn1/7R b - - e7f5 g3g6 f7g7 h6h7
3r4/4k3/p3b1p1/2q1bNP1/2p2B2/2P2Q1p/P4R1P/6KB b - - e6f5 f4e5 c5e5 f2e2 d8d1 g1f2
r2q2k1/pp5p/2np3b/5p2/4rPP1/1P6/PBP2Q1P/2KR2NR w - - g4f5 e4f4 f2d2 f4h4 d2h6 h4h6
4r3/p1NQ1pkp/1p1pr1p1/8/4PP2/1P4P1/P4RKP/3q4 b - - e6e7 c7e8 g7f8 d7d6 d1d6 e8d6
3q1rk1/1b4p1/4p2Q/p3Pp2/2pB1P2/2P3R1/Pr4PP/R5K1 b - - b2g2 g3g2 b7g2 h6e6 g8h7 g1g2
8/8/8/p7/1p2Bp2/1Pr2P2/P1P3k1/4K3 b - - c3f3 e1e2 g2g3 e4f3
3r2k1/pp4p1/2p3r1/4p3/5qPR/3P4/PPP1Q1K1/7R b - - d8f8 h4h8 g8f7 h8f8 f7f8 h1f1
5r2/4R2p/4Q1pk/p2P4/1p3q2/1P6/PP5P/1K6 w - - d5d6 f4f1 e6e1 f1d3 b1c1 f8f1
5rk1/1p1P1ppp/8/2BqN2b/8/4Q2P/P5PK/8 b - - f7f6 c5f8 f6e5 e3b3 d5b3 a2b3
4r2r/pppk1p1p/3n1Q2/3N4/3P4/P1P1PP1q/8/R1B2KR1 w - - g1g2 h8g8 f6e7 e8e7
r5k1/p1p3pp/2pb4/3p4/6bB/3B1R2/PnP1N3/R5K1 w - - f3e3 d6c5 h4f2 c5e3
8/7R/4pqp1/1pQ3kp/2pP4/P1P4P/1r4PK/8 b - - f6f5 c5e7 g5f4 h7f7
4r1k1/p6p/6p1/2q2p2/8/1P3Q1P/P2R2P1/4rR1K w - - f1e1 e8e1 h1h2 c5g1 h2g3 e1e3
2b2rk1/r1p1q2p/p2pP1pP/6P1/8/2QP4/P1P3P1/1R3RK1 b - - c8e6 f1f8 e7f8 b1b8 c7c5 b8f8
r4rk1/p4ppp/1bNq1n2/1P1p4/8/7b/P1P2PP1/RNBQ1RK1 w - - g2h3 d6g3 g1h1 g3h3
2r5/pp4pp/5k2/2r1pb2/1b6/1BN1P3/PP3PPP/2RK3R w - - c3d5 c5d5 b3d5 c8d8 d1e2 d8d5
8/6kp/6p1/p7/B1p3Q1/2Pp3P/P4qP1/3Rr2K w - - h1h2 f2g1 h2g3 e1e3 g4f3 e3f3
2r4k/bbr1n1pp/p2p4/3P1p1q/1P3P2/P1NQ2PP/BB5K/2RR4 w - - d3e2 h5e2 c3e2 c7c2 c1c2 c8c2
6k1/5pp1/p5q1/1p2p2p/1P4n1/P3PQN1/2r3B1/3R2K1 b - - h5h4 f3a8 g8h7 g2e4
2kr1b1r/1pq3p1/p4p2/7p/R2pN3/1B1P1P1b/2P1QK1P/7R b - - d8e8 a4c4 f8c5 c4c5 c7c5 e4c5 e8e2 f2e2
r2q4/p3kpQ1/1p5p/1Pp1r3/P7/8/2B2PPK/5R2 b - - e5h5 h2g1 d8d2 c2g6 h5g5 g7f7
r4r1k/pbp1b2p/1p1pp1q1/7n/PPPPn3/1N3N1P/2Q1BPPB/R4RK1 w - - e2d3 f8f3 d3e4 b7e4 c2e4 g6e4
7k/3n3p/2RP4/p4K1p/8/4P3/P2r2PP/8 b - - d2g2 c6c8 h8g7 c8c7 g7h6 c7d7
2r2r1k/pp2Nppp/3p1p2/2n5/4P3/2Q2B1P/qPP2PP1/2KR3R w - - c3a3 c5b3 a3b3 a2b3 e7c8 f8c8
3b4/3k4/8/4R3/4P3/3KB1p1/6r1/8 w - - d3d4 d8f6 d4d5 f6e5
r1b2rk1/pp4p1/2p4p/3Pn1q1/8/2N1PPP1/PPQ2KP1/2R2B1R w - - d5c6 e5g4 f2e1 g5e3 c2e2 e3c1
6rk/p4p1p/6r1/1B1R4/1P3q2/P3p1PQ/5P2/5NK1 w - - h3g2 e3f2 g2f2 g6g3 f1g3 g8g3 g1f1 g3f3
6k1/8/5n1P/4p3/5p2/5Kp1/2B3P1/8 b - - f6d5 c2b3 g8h7 b3d5
5bk1/8/3p3p/2pPp1p1/p3PqP1/P2bNQ1P/1P1N2K1/8 w - - d2f1 d3e4 f3e4 f4e4
6nk/6p1/p7/1p2Q3/7p/2B5/PPP1KPq1/8 b - - h4h3 e5h5 g8h6 h5h6 h8g8 h6e6
r1k4r/1p2Rb2/p2p3p/QBpq2p1/3p4/P5P1/1PP4P/2K5 b - - c8b8 a5c7 b8a7 b5c6
r2qr1k1/4b1p1/p4pQp/1p6/1P6/P7/1B3PPP/R3R1K1 b - - d8d2 b2f6 e7f6 e1e8 a8e8 g6e8
4r1k1/5b2/1p5Q/8/2Pqp3/4R2P/P4PP1/6K1 b - - d4a1 g1h2 a1g7 e3g3 g7g3 h2g3
r2qr3/1p3p1k/4pPp1/3p2Qp/8/6R1/5PPP/5RK1 b - - e6e5 g3h3 h7g8 h3h5 d8f6 g5f6
4r1k1/pp2ppbp/6p1/3R1b2/3PnB2/qP1N1N1P/P1Q2PP1/6K1 b - - e8c8 c2c8 f5c8 d5d8 g7f8 f4h6
3n1rk1/1p2qpbp/p3b1p1/2p5/2P1NQ2/P1N5/1PP2PPP/2K1R3 b - - e6f5 c3d5 e7e6 e4f6 e6f6 d5f6 g7f6 g2g4
6k1/5ppp/p3p3/1P1pP1q1/1P1P4/2r1rQ1P/R5P1/4R1K1 w - - f3f2 e3e1 f2e1 c3c1 e1c1 g5c1
r3k2r/pppb1ppp/2n1pn2/8/QbPPq3/2N1B3/PP2NPPP/R3KB1R w KQkq - a2a3 c6d4 a4b4 d4c2 e1d2 c2b4 c3e4 f6e4
r3kb1r/pp1bqppp/5n2/1B1pn3/8/2P5/PP1NQPPP/R1B1K1NR w KQkq - g1f3 e5f3 d2f3 d7b5
r1b1r1k1/5ppp/2p2n2/3P1P2/4P3/2Q2P1P/qP6/1NKR2R1 b - - c6d5 c3f6 g7g6 f5g6
rnb2rk1/pp3pp1/2p1P2p/q1b3NQ/4P3/2NB3P/PPP2nP1/R1B1K2R b KQ - h6g5 e6f7 f8f7 d3c4
6rb/1p1k4/p2n4/2B2Pp1/1P2p2p/P6P/2R1B1P1/6K1 b - - d6f5 e2g4 d7e6 c2f2
r4rk1/3p1p2/4pPp1/1p1q3p/p4Q2/P4R2/6PP/5N1K b - - g6g5 f3g3 g8h7 g3g5 f8g8 g5d5
2r5/1R3pp1/2n1p1p1/3pq1k1/8/8/3Q2BP/7K b - - e5f4 h2h4 g5g4 g2h3 g4h3 d2f4
3q2k1/Q4pbp/2p5/8/8/4B1P1/PP3P1P/3r1BK1 w - - a7a4 d8d3 a4d1 d3d1
r2q4/pp2ppk1/2p2np1/4Q1N1/3P4/8/PPP2PP1/2K4R b - - d8d6 h1h7 g7g8 h7h8
r2q3r/5kbp/5pp1/1p1p4/2nP4/B1P3Q1/1P3PPP/RN2R1K1 w - - e1e7 d8e7 a3e7 a8a1
r2q1rk1/pp2b1pp/2p2np1/3pP1B1/6P1/1QN1P2P/PP3P2/R3K2R b KQ - f6e4 g5e7 d8e7 c3e4
5rk1/5p2/3Q2p1/2pP2q1/3bBN2/6P1/Pr5P/5R1K b - - d4e5 d6f8 g8f8 f4e6 f8e7 e6g5
6k1/2q2pp1/p5r1/1p2b2p/1P1p4/P2P2PP/2PB1P2/3QR1K1 w - - d2f4 e5f4 e1e8 g8h7 d1h5 f4h6
3r3r/bpq3k1/p4ppp/4Nb2/2B3P1/1P3n1P/PB3P2/RNQ1R1K1 w - - e5f3 c7g3 g1h1 g3f3
2r2rk1/3p3p/4p1pP/1p1b1q2/3R3Q/6B1/1P3PP1/4R1K1 b - - g6g5 d4g4 f8f6 g4g5
7k/1q4p1/3b1r1p/5p2/3Q1P2/4B3/P4PRP/7K w - - h2h3 f6g6 f2f3 b7f3
5rk1/3q1pb1/p1pp1Bp1/4p2p/p1B1P3/3PNR2/1rP1KPR1/8 b - - a4a3 g2g6 g8h7 g6g7
5rk1/3r2p1/p2Nn3/1p2P2Q/1PpP3q/P5P1/2R2n1K/8 w - - h5h4 g7g5 h4h5 d7h7
7k/1p4p1/p3p3/3p4/1P3q2/P2B2PP/4QP1K/2r5 b - - f4f6 e2h5 h8g8 h5e8 f6f8 d3h7 g8h7 e8f8
rn5r/ppq2kp1/2p1p2p/8/4N3/3P3P/PbP2PP1/1R1Q1RK1 b - - b2f6 b1b7 c7b7 e4d6 f7e7 d6b7
r5k1/pp4bp/3p2p1/2pPp2r/2P2B1q/2N5/PP3P2/R2QNRK1 w - - d1f3 e5f4 f3g2 h5g5
4k3/8/4P3/P4P2/3B2K1/r1p3P1/8/8 w - - f5f6 a3a4 g4f5 a4d4
rn2kbnr/pp3ppp/4p3/2PpP3/6b1/2q1BN2/P2N1PPP/2RQKB1R b Kkq - g4f3 d1a4 b8d7 c1c3
5rk1/p5pp/q1p5/3bPp2/2P1nQ2/1P2B3/P5PP/RN3K2 w - - b1d2 g7g5 f4g5 e4g5
4R3/1pp2kpp/2n2p2/p4q2/P7/N1P4P/1P4P1/4R1K1 b - - c6e5 e8e5 f6e5 e1f1 f7e6 f1f5
4r1k1/Q4pp1/2p3r1/3pq3/1P1R1N1P/4P1K1/P1R2P2/8 w - - g3f3 e5f5 f3e2 f5c2
1rb5/p4Qpk/2p1p2p/3p4/3P1N2/8/PqP3PP/5RK1 b - - b2c2 f4h5 c2g6 h5f6 g6f6 f1f6
1r6/p1rkbp2/1P1p3p/Q3p1p1/4P3/3q1N1P/5PP1/RR4K1 b - - b8b6 f3e5 d6e5 b1d1 d3d1 a1d1
r3k1r1/pp3p1p/1q2p2B/2bpn3/8/2N1PB1b/PPP2PPP/1R1Q1RK1 w q - h6f4 e5f3 d1f3 h3g2 f3g2 g8g2
2r4k/pp2q1p1/1b2b2p/3nB3/3PN3/8/PP1Q2PP/5RK1 b - - e6g8 d2h6 g8h7 e4g5 b6d4 e5d4
r4rk1/ppp2pp1/2nb2qp/8/3P2b1/2N1PN2/PP2BPPP/R2Q1RK1 w - - e2d3 g4f3 d3g6 f3d1
1r2k2Q/pb2nq2/1p4pp/2b2p2/8/8/P2R2PP/3R3K b - - e7g8 h8e5 f7e7 e5b8 e8f7 d2d7
r1r3k1/1p1q1p2/4bB1p/2pp3P/p4R2/3Q4/1P3PPK/8 b - - e6g4 d3g3 d7e6 f4g4 e6g4 g3g4
5rk1/1b3ppp/pqn5/1p2P3/6Q1/P1P1RN1P/1P3PP1/RN1r2K1 w - - e3e1 c6e5 e1d1 e5g4
r1b2rk1/pp3p1p/3pp1pQ/2p5/3nP3/P2P1q1P/B1P4K/4R1R1 b - - e6e5 g1g6 h7g6 h6g6 g8h8 g6h6
2r3k1/5pp1/5P1p/p7/5Q2/7P/q4PP1/3R2K1 b - - a2b2 f4g4 b2f6 g4c8
2r3k1/1q3pbp/1p2p1p1/4P3/1P6/3RQN1P/1r3PP1/3R2K1 b - - b2b4 d3d8 g7f8 e3h6 c8d8 d1d8 b7e7 f3g5`.split('\n'),
  skewer: `6k1/8/1P5p/P5p1/2rp1rP1/4K2P/R7/3R4 w - - e3d3 c4c3 d3e2 c3e3 e2d2 f4f2 d2c1 f2a2
8/6pk/7p/p4P2/P4RP1/7P/1r6/6K1 w - - h3h4 b2b4 f4f3 b4g4
r1k1r3/1R5R/2pp2p1/p7/2P1PPb1/2K3P1/P7/8 b - - a8b8 h7c7 c8d8 b7b8 d8c7 b8e8
r2qkbnr/1p6/2p1pp2/p2p1b2/3P2p1/2NPP3/PP3PPB/R2QK1NR w KQkq - h2c7 h8h1 c7d8 h1g1 e1e2 g1d1
8/p4Rp1/2k1N3/3pP3/p1nP4/P7/1r6/5K2 b - - c4a3 e6d8 c6b5 f7b7 b5c4 b7b2
3r1rk1/pp2qpp1/2p1p2Q/8/8/1P4R1/6PP/5R1K b - - g7g6 g3h3 f7f6 h6h8 g8f7 h3h7 f7e8 h7e7
8/5Q1p/1p5p/2p4k/p7/6qP/P5P1/7K b - - h5g5 f7g7 g5f4 g7c7 f4e4 c7g3
4r1k1/pp4p1/1b1Rr1Pp/8/4pB2/2P5/P1P2P1P/5RK1 w - - f1d1 e6d6 d1d6 b6c7 d6d7 c7f4
2r3k1/5p1p/1qP1p1p1/3pP3/Pr3P2/R1Q4P/6P1/2R3K1 w - - c3c5 c8c6 c5b6 c6c1
2k4r/1p4p1/p1p5/4q2p/1P6/P7/1K3QPP/2Rr1B1R w - - b2b1 d1c1 b1c1 e5a1 c1c2 a1a2
6r1/p1p1b2p/1p2Pk2/7N/2B2P2/5K1P/PP6/8 b - - f6f5 c4d3 f5e6 d3c4 e6d6 c4g8
8/6pk/1pqr2bp/8/2P2Q2/7P/5RPK/5R2 w - - f2d2 d6f6 f4b8 f6f1
r1bq1rk1/pp6/4pppQ/3pn1p1/8/2N1R3/PP3PPP/3R2K1 b - - f8f7 e3h3 f7g7 h6h8 g8f7 h8d8
6R1/1k4P1/p5r1/1pp5/8/5K2/1P6/8 b - - b7c7 g8a8 g6g7 a8a7 c7c6 a7g7
r2q1rk1/ppp1p3/3p3Q/2n1n2R/2P1P2B/2P2P2/P3KP2/8 b - - g8f7 h5f5 f7e8 f5f8 e8d7 f8d8
2k5/1pp5/p7/3P4/6q1/2PQ4/PP3RP1/1K5r w - - b1c2 g4a4 c2d2 h1d1 d2e2 d1d3
1r5k/p2bq1bp/2Q3p1/4pp2/2B4P/2N2P2/PPP3P1/1K5R w - - c6c7 b8c8 c7a7 c8c4
1k2r2r/2p3pp/Qp6/2pbq3/P7/2P1B3/1P4PP/4RRK1 w - - a4a5 e5e4 a6e2 d5c4 e2f2 c4f1
r5k1/pp1q1ppp/5n2/2pp4/3b4/1BNP1Q2/PPP2PPP/R5K1 b - - a8e8 b3a4 b7b5 a4b5 d7b7 b5e8
2kr1b2/pp1np1pr/2p4p/3p2P1/3N1q1P/2PQ1P2/PP6/RN2K2R w KQ - d3h7 f4c1 e1e2 c1h1
r2q1rk1/1pp1bppp/p3b3/3n4/2Bp1B2/3P1Q2/PPP2PPP/RN2R1K1 w - - b1d2 d5f4 f3f4 e7g5 f4f3 g5d2 e1e6 f7e6
rnb2bnr/ppp2k1p/3q4/1B4pQ/5p2/2N5/PPPP2PP/R1B1R1K1 b - - d6g6 b5e8 f7g7 e8g6
rq4k1/5pPp/2p5/3p1bP1/N2Qr3/1PR1P3/1KP2P2/7R w - - d4f6 e4a4 f6f5 a4a2 b2c1 a2a1 c1d2 a1h1
rq2k2r/3nnpb1/p1bQp1pp/1pp5/4P1PP/2N1BPN1/PPP5/1K1R1B1R w kq - e3c5 d7c5 d6c5 b8g3
8/2R4p/1p1p4/1P1B1k2/2P4q/6p1/1B6/5K2 w - - c7d7 h4f4 f1e2 f4f2 e2d3 f2b2
1b1qk2r/5r2/pp2Q2p/2p5/PnP5/5P2/1P3P2/R1B1R1K1 b k - f7e7 e6g6 e8d7 e1d1 d7c8 d1d8
2r5/1ppR1rbk/p1n3q1/5pp1/1P6/P3P1B1/3NQPP1/2R3K1 w - - e2d3 f7d7 d3d7 c8d8 d7c7 d8d2
4r1k1/p6p/bp1p2pB/3r1q2/P1p1p3/2Q1R1RP/1P3PP1/6K1 b - - f5e5 e3e4 e5c3 e4e8 g8f7 e8f8
r5k1/ppq1rpp1/8/3Qpb1P/8/P2P4/BPP2PP1/2KR3R w - - g2g4 f5e6 d5e4 e6a2
3rr3/1p1q1pk1/p1n1p3/P3P1pP/6R1/2N1NQ2/1P5K/8 b - - e8h8 f3f6 g7f8 f6h8
3q1k2/1p3p2/2pN1p1P/2P5/1p4R1/8/4rPP1/1K5R b - - d8a5 g4g8 f8e7 g8e8 e7d7 e8e2
kr5r/p1b5/2p1p1p1/2qnPpNp/P2P1PnP/2B2QP1/6B1/1R2R1K1 b - - c5c3 f3c3 d5c3 g2c6
r5nr/1q2kppp/p1n5/3pPpQ1/8/8/PPP2PPP/R3KB1R b KQ - f7f6 g5g7 e7e6 g7b7
4Q3/8/4p1k1/6p1/2P3q1/1P6/2KN3r/8 b - - g6f5 e8f7 f5e5 f7c7 e5f6 c7h2
8/5k2/2R3p1/4P1P1/8/6K1/2p5/2r5 w - - g3f2 c1h1 c6c2 h1h2 f2f3 h2c2
6k1/7p/1Pb2p1n/2N5/2Pp1PP1/7r/1R6/4B1K1 w - - b6b7 h3h1 g1f2 h1h2 f2g3 h2b2
8/3R1k2/2p4p/p5pP/P3N3/2B2q2/1K6/8 b - - f7e6 e4c5 e6f5 d7f7 f5g4 f7f3
4rrk1/pp1b2qp/n3ppp1/2P5/2pP1QPP/P1B1PN2/5P2/R3K2R w KQ - g4g5 f6g5 f4e5 f8f3
1r4k1/6pp/6q1/4Q3/2P5/Pp4P1/7P/1K2R3 w - - e5e4 b8e8 e4g6 e8e1
8/p2nk3/1p2p2p/4Pp2/1N1K1P2/P4b2/BP5P/8 w - - d4c4 a7a5 b4c2 f3d5 c4b5 d5a2
rn3k1r/ppN1bppp/5n2/1Q6/4p3/8/PP2Nq1P/2KR3R b - - f2c5 b5c5 e7c5 d1d8 f8e7 d8h8
7k/p4p1p/6p1/3P4/8/2r3P1/4PP1P/5K1R w - - e2e4 c3c1 f1e2 c1h1 d5d6 h1b1
8/p2R2p1/1kp4p/4r3/2K5/2P5/Pr4PP/3R4 w - - d7g7 e5c5 c4d4 c5d5 d4e4 d5d1
8/4q3/P4pk1/2Np1p1r/3PnQp1/4P1P1/6P1/5RK1 w - - f1a1 e7h7 c5e4 h5h1 g1f2 h1a1
3r2k1/p7/1p5p/6p1/1PpB4/2P2qP1/PQ2KP1n/3R4 w - - e2e1 d8e8 e1d2 e8e2 d2c1 e2b2
1r4k1/5ppp/1qR1pn2/3p4/3P4/4P3/rP1Q1PPP/2R3K1 b - - b6b2 c6c8 f6e8 c8b8 b2b8 d2a2
3r3r/5Rp1/1k5p/1Bp4q/QpP1P3/4K3/1P4P1/8 b - - h5f7 a4a6 b6c7 a6a7 c7d6 a7f7
2k2b1r/pp3ppp/8/1b1r4/8/4BKP1/PP3PBP/R6R w - - h1d1 d5d1 a1d1 b5c6 f3e2 c6g2
2kr4/Qp6/1Bp4p/4p3/1qP3bP/2N5/P1P3P1/2K5 b - - b4c3 a7a8 c8d7 a8d8 d7e6 d8c8
2r2rk1/pb1n1pp1/1p5p/8/3q4/P7/1PBN2PP/2RQR2K b - - d4d5 c2e4 c8c1 d1c1 d5c5 e4b7 c5c1 e1c1
r6k/2p3pb/4n1P1/3R4/p3p3/2r1B3/5PK1/7R b - - a4a3 h1h7 h8g8 d5h5 g8f8 h7h8 f8e7 h8a8
5rk1/1pp1b1p1/p1q3r1/4Q3/1P1p2Pp/P2P3P/2P2P2/R1B1R2K w - - e5e4 g6e6 e4c6 e6e1 h1g2 b7c6
8/8/2R2p2/p2kp3/2N5/BP2K3/P1P3rr/8 w - - c6f6 g2e2 e3f3 h2f2 f3g3 f2f6
2k5/R1P2p1p/P2p1p2/8/4r3/1K4P1/8/8 b - - e4e7 a7a8 c8c7 a8a7 c7b6 a7e7
r1bqk3/p1p2p2/2P2n2/1Q2p1r1/2p1P2P/2P5/P4PP1/R3KB1R b KQq - a7a6 h4g5 a6b5 h1h8 f6g8 h8g8 e8e7 g8d8
r2r3k/pp4pp/1q6/4P3/2QR1P2/6P1/PP5P/4R1K1 w - - e1d1 d8d4 c4d4 a8d8 d4b6 d8d1 g1f2 a7b6
4r1k1/pr5p/2p1bBPR/4P3/N2p4/1P6/PK6/8 b - - h7g6 h6h8 g8f7 h8h7 f7f8 h7b7
r4rk1/1p1bq2p/p3p1p1/3p4/3Q4/2P3R1/P1B2PP1/4R1K1 b - - a8c8 c2g6 h7g6 g3g6 g8f7 g6g7 f7e8 g7e7
1k4r1/p1b5/p1Q5/2p1q3/3p4/3P2p1/1PP2R1P/R5K1 w - - h2g3 e5g3 g1f1 g3g1 f1e2 g1a1
8/5pk1/R5pp/1K6/4rrP1/P6P/2P4R/8 w - - a3a4 e4e5 b5c6 f4f6 c6c7 f6a6
1R6/8/1P6/k7/7p/2r5/6K1/8 b - - c3b3 b8a8 a5b6 a8b8 b6c7 b8b3
2k5/p4p2/1p5q/8/3QpP2/P3PbPr/2P2R1P/1R4K1 w - - a3a4 h3g3 g1f1 h6h3 f1e1 g3g1 e1d2 g1b1
2k4r/pp3p2/3pb3/3p4/P2P4/2P2Bq1/1P3R2/R3Q1K1 w - - g1f1 e6h3 f1e2 h8e8 e2d2 e8e1
r1b1k2r/1p2qp2/p1p3p1/2bp3p/7R/2NBPQP1/PP3PP1/2KR4 b kq - c8g4 f3g4 h5g4 h4h8 e8d7 h8a8
8/8/8/7R/1Pp1k1K1/2P5/1P6/6r1 w - - g4h4 e4f4 h4h3 g1h1 h3g2 h1h5
7r/4kpbp/8/3Q2P1/4P1b1/8/r4P2/4KBNR w K - e4e5 a2a1 e1d2 a1d1 d2e3 d1d5
r1b1kb1r/ppp2pp1/2np3p/8/Q1B1P3/4BN2/Pq3PPP/RN2K2R w KQkq - e3d4 b2c1 e1e2 c1h1 b1d2 h1g2 c4d5 c8d7
rn5r/pp3k2/2p2b1p/7Q/3Pq3/8/PPP3P1/R1B2RK1 b - - e4g6 f1f6 f7f6 h5e5 f6f7 e5h8
8/R4p2/4PPk1/8/5K2/8/8/6r1 b - - f7e6 a7g7 g6f6 g7g1
3qr1k1/1b3pp1/p2p1b2/1p6/1P2PBQ1/P1pP1P2/B5PP/4R1K1 w - - g4g3 f6h4 g3g4 h4e1
8/p7/Pb6/1P1k3p/8/3K4/8/4B3 w - - d3c3 b6a5 c3d3 a5e1 b5b6 e1f2 b6b7 f2g3
1r4k1/1r2bp1p/pBpRb1p1/2P1p3/N3P3/P5P1/1P3P1P/4R1K1 w - - d6c6 e6d7 c6c7 d7a4 c7b7 b8b7
5q2/1p5k/6p1/p7/P3P3/6rp/1PQ1K2R/R7 w - - h2f2 f8f2 e2f2 g3g2 f2f3 g2c2
r1bqkb1r/7p/pn2pp2/6BQ/3p4/2N5/PPP2PPP/R3R1K1 b kq - e8e7 g5f6 e7f6 h5h4 f6f7 h4d8
3r1rk1/ppqnb1p1/2p1p2p/8/2P5/P1N4P/1P1QBPP1/2R2RK1 w - - e2g4 e7g5 d2e1 g5c1
r2r2k1/p4p1p/2p1bQ2/5p2/5N2/q2B4/P1P3PP/R6K b - - d8d6 f4h5 g8f8 f6h8 f8e7 h8a8
5K2/5p1k/6b1/6Pp/1R5P/6r1/1N6/8 w - - b2a4 g3g4 b4b8 g4a4
b4r1R/p4r1R/1p2pkp1/4P3/2P5/5P2/P3B3/4K3 b - - f6e7 h8f8 e7f8 h7h8 f8g7 h8a8
4rr1k/p5bp/p2p1pp1/2q5/5Pn1/2NQ1N2/PPP1R1K1/1RB5 w - - d3d4 e8e2 c3e2 c5c2
3rr3/pp6/7p/5N2/4k3/2P2R2/P5P1/7K b - - e8e5 f5g3 e4d5 f3d3 d5c4 d3d8
1r5r/R1p1q1k1/4pp2/3P2p1/2N1P2p/6P1/2B2PP1/Q6K w - - g3h4 h8h4 h1g1 b8h8 g1f1 h4h1 f1e2 h1a1
8/2k5/Qp6/2b5/2P5/3q4/KP6/8 b - - c7c6 a6c8 c6d6 c8d8 d6e5 d8d3
5r2/6RR/pr2k3/1pp2p2/3p1Pp1/PP1P2K1/1P3P2/8 b - - b5b4 g7g6 f8f6 g6f6 e6f6 h7h6 f6e7 h6b6
3r1rk1/1pq5/p2bp2Q/P2n4/3p1P1P/2P5/1P1B4/R4R1K b - - d5f6 f1g1 g8f7 g1g7 f7e8 g7c7
2k1rb1r/pp2q1pp/2p2p2/4n3/3pN3/P1PB2Q1/1P3PPP/3RR1K1 b - - e5d3 e4d6 e7d6 e1e8 c8d7 g3d6 f8d6 e8h8
1r2r3/2qkp2Q/p2p1p2/1p6/3P2P1/2P4P/1P6/4R1K1 b - - e8h8 e1e7 d7d8 e7c7 h8h7 c7h7
r2qk1r1/p1pn1pBp/2Q1p3/2b5/5P2/1P6/P1PN2PP/R3K2R w KQq - g7f6 d8f6 c6a8 e8e7 a8g8 f6a1 e1e2 a1h1
2r1r1k1/pp3pp1/5n2/7p/1q3N1P/3R1P2/PPP2QP1/1K1R4 w - - f2d4 c8c4 d4a7 c4f4
1rb1r1k1/2pp1ppp/2p2n2/p1q5/4P3/2NB1P2/PPPQ2PP/1R2K2R w K - d2f2 c5c3 b2c3 b8b1 e1d2 b1h1
8/3K2p1/3p3p/3q1k1P/8/6P1/8/Q7 w - - a1g7 d5b7 d7d6 b7g7
r3k1Q1/pppq4/8/2p4r/2PbP3/8/P5PP/4KR2 b - - e8e7 f1f7 e7d6 f7d7
2r2r1k/1p2q1b1/p5pp/5pN1/P2BpP2/1Q1n2K1/1P4P1/R6R b - - g7d4 h1h6 h8g7 h6h7 g7f6 h7e7 d4f2 g3h2
r3k1nr/pp3ppp/3bp3/3pq3/2p5/2P1B1P1/PP3P1P/RN1Q1RK1 b kq - g8f6 e3f4 e5f5 f4d6
4rk1r/p1p2pp1/3b4/6Q1/2b5/2KB2P1/P1P2q1P/1R2R3 b - - f2f6 g5f6 g7f6 e1e8 f8e8 b1b8 e8e7 b8h8
3r1rk1/2p3pp/1p2Pn2/p7/2PQ4/3B3P/qP4P1/2KR3R w - - d4f4 d8d3 d1d3 a2a1 c1c2 a1h1
8/R2k4/3P2p1/K5pp/6P1/4P1BP/1r3P2/2r5 b - - d7e6 a7e7 e6d5 e3e4 d5c4 e7c7 c4d3 c7c1
5rk1/1p4p1/4p2p/pq2Pp2/1bpP3P/2R1PNP1/1K2Q3/2R5 w - - e2c4 b4c3 b2c3 b5c4 c3c4 f8c8 c4b5 c8c1
8/6P1/1ppk4/p2p3P/6Q1/2P5/P1P1r1K1/4r3 w - - g2h3 e1h1 h3g3 h1g1 g3f3 g1g4 f3g4 e2g2
5N2/pp6/2p3k1/B1P1Kp2/2P4r/PP2p3/8/8 b - - g6g5 a5d8 g5h5 d8h4 h5h4 f8g6 h4g4 g6f4
4r3/pp2rk1R/6p1/8/6N1/3B1p2/PPP5/1K6 b - - f7g8 g4f6 g8f8 h7h8 f8g7 h8e8 g7f6 e8e7
3r3r/p1qkb1p1/2pp3p/3ppp2/b7/N1PP4/PQN2PPP/1RB2RK1 w - - b2b4 a4c2 a3c2 d8b8 b4a4 b8b1
1k1r4/Npp5/3p4/R2n4/P6p/4r2P/2P3P1/1R4K1 b - - d5c3 a7c6 b8c8 a5a8 c8d7 a8d8
4r1k1/pp4pp/8/2pP4/2Pqp3/1P1P3Q/P5PP/4R1K1 w - - h3e3 e4d3 e3d4 e8e1 g1f2 e1e2 f2f1 c5d4
2k2r2/1p6/p1p5/8/3R4/2P1P2r/PP3p2/3R1K2 w - - d4f4 f8f4 e3f4 h3h1 f1f2 h1d1
8/4r3/3pk1Q1/4p3/2R2p2/7P/4q1P1/6K1 b - - e6d5 g6g8 e7e6 g8a8 d5c4 a8a6 c4c5 a6e2
Q7/2b2kq1/1p1P2p1/p3Pp2/P4n2/8/3K2P1/7R b - - g7e5 h1h7 f7e6 h7e7 e6d6 e7e5
3r1rk1/p4qpp/2p2p2/8/1bP2Bn1/1NN2QPb/PP3P1P/2R1R1K1 b - - f7c4 e1e4 c4f7 e4b4
rnbqk3/pp2p2Q/2p5/3pP3/8/2N5/PPP2PP1/2KR4 b - - e8d7 c3d5 c6d5 d1d5 d7c7 d5d8
1r2k3/p4pp1/3b2q1/2pP4/4PPPr/2B1KR2/P3Q3/2R5 w - - f3g3 d6f4 e3f4 g6h6 f4f3 h6c1
2kr3r/4b2p/6p1/5p2/3P1B2/5KP1/7P/RN6 b - - e7d6 f4d6 d8d6 a1a8 c8d7 a8h8
8/r4p1k/4b1pp/4P1b1/3R4/3Q1P2/6PP/KR6 w - - d4a4 a7a4 a1b2 a4a2 b2c3 a2a3 c3d4 a3d3
8/pp1R3p/6p1/4Pk2/5P1r/PP6/8/2K5 b - - f5f4 d7d4 f4e5 d4h4
rnb1k1nr/ppppq1pp/1b3p2/4N3/3PP3/2P5/PP3PPP/RNBQKB1R w KQkq - d1h5 g7g6 e5g6 e7e4 f1e2 e4g6
8/1pk2p2/4p2P/2KbP1P1/2P2P2/P3B3/4Q3/1q6 w - - c4d5 b1b6 c5c4 b6a6 c4d4 a6e2
2r3k1/pp3p1p/4bPp1/8/1P3B2/2q4P/2P2Q2/2K1RB2 w - - e1e3 c3a1 c1d2 c8c2 d2c2 a1a2 c2d3 a2f2
8/P7/7p/1P4p1/8/5pkP/2r5/4RK2 w - - e1a1 c2h2 f1e1 h2h1 e1d2 h1a1
8/p2n4/4p3/3k4/2pPp3/1pQq4/1P3PP1/2R3K1 b - - d3d4 c3d4 d5d4 c1d1 d4c5 d1d7
8/8/7p/1p4k1/RP1K2P1/1r6/8/8 w - - a4a6 b3b4 d4d3 b4g4 a6a5 g4b4
3r4/4k2R/3p2K1/p1pP3p/1pP5/7P/8/8 b - - e7e8 g6f6 d8b8 h7h8 e8d7 h8b8
6r1/1kp3p1/1p3p1p/1r1p4/p2P1Q1P/P2RP3/qPP2P2/2K3R1 w - - d3c3 a2a1 c1d2 a1g1 f4c7 b7a6 c7d7 g1f2
8/8/k7/1R5P/p1P3P1/8/5p1r/5K2 w - - b5b2 h2h1 f1f2 h1h2 f2g3 h2b2
7k/1pp4p/1b1p3p/pP1qp3/P2P4/4R2P/3Q1PrP/R4K2 w - - e3g3 g2g3 h2g3 d5h1 f1e2 h1a1
Q1b4r/pq2pp1p/1k3bp1/1B6/8/4B3/P1P3PP/3R3K b - - b6b5 d1b1 b5c6 b1b7 c8b7 a8a7
8/2q5/8/p4kpp/2Q1p3/P1K1P1PP/1P6/8 b - - c7g3 c4f7 f5e5 f7c7 e5e6 c7g3
r7/pp2p3/2n1p2Q/q1ppk3/4P3/1PPP4/P3KPP1/R7 b - - a5c3 h6g7 e5d6 g7c3
q3k3/3n2p1/p3p3/1p4p1/4N1Q1/2P5/PP2KPPb/R5r1 b - - g1a1 g4e6 e8d8 e6g8 d8e7 g8a8
2kr2r1/Qpp1bp2/8/8/2P1BN2/6P1/P3P2P/qN4K1 b - - d8d1 g1g2 c7c6 a7a8 c8c7 a8g8`.split('\n'),
  discoveredAttack: `6k1/1p3p1p/pqb1p3/6p1/1PP4N/2B5/P1P1QnPP/3R3K w - - h1g1 f2d1 c4c5 d1c3
1qr2rk1/pb2bppp/8/8/2p1N3/P1Bn2P1/2Q2PBP/1R3RK1 b - - b8c7 b1b7 c7b7 e4f6 e7f6 g2b7
2kr3r/pbpq1N1n/1pnp2p1/3Np3/4Pp1b/P2P1Q1P/BPPB1PP1/R3K2R b KQ - d7f7 d5b6 c8b8 a2f7
r1b3k1/6pp/1q1p3r/p2PPp2/1pP4b/1P2QBn1/PBN3PP/R4R1K w - - h2g3 h4g5 h1g1 g5e3
2r2q1k/1p6/p3b1Bp/3p1p2/4pP1Q/8/PPP5/2K4R b - - c8c6 h4g5 h8g8 h1h6
r7/p1p1kp2/1p1pnN1p/6q1/4P3/2P5/PP3QP1/5RK1 b - - c7c6 f6d5 e7d8 f2f7
5rk1/pp2R1pp/4p1q1/3pP3/3P4/5rn1/PP3PPP/3QR1K1 w - - g2f3 g3f5 g1h1 f5e7
5r2/5pk1/p6p/7b/B1R5/P5P1/NP1pr2P/R5K1 w - - a4d1 e2e1 g1f2 h5d1
r1b1k2r/pp1pqppp/2pb4/1B2n3/4Q3/2P2N2/PP3PPP/RNB1K2R w KQkq - b5a4 e5d3 e1f1 e7e4
4r3/2R2pkp/r1N3p1/3pn3/8/P7/1PR3PP/6K1 w - - c2e2 e5f3 g1f2 e8e2 f2e2 a6c6
r2q2k1/3n2bp/1p1B2p1/p2Ppn2/P1P1N3/5P1P/2Q2P2/1R2K2R w K - c2d3 f5d6 e4d6 d7c5 d3e3 d8d6
r2b1rk1/1b1q1pp1/p1pp3p/np2pN1P/4P3/1B1PNQ2/PPP2PP1/R3K2R b KQ - a5b3 f3g4 d8g5 f5h6 g5h6 g4d7
5rk1/p1p2ppp/2rq1b2/2np4/4p3/BP4PP/P1QPPPB1/1R2K1NR w K - b1c1 c5d3 e2d3 c6c2 c1c2 d6a3
3rn3/1p3k1p/p1qb2p1/5P2/2P5/1P2RR1P/P1Q3K1/8 b - - g6g5 f5f6 d6f4 c2h7
2q5/4Q3/4p1k1/3p2P1/p2Pp3/4P3/5PK1/8 b - - a4a3 e7f6 g6h7 g5g6 h7h6 g6g7 h6h7 f6f8
r1b2rk1/5p1p/p3pP2/1p1p4/5q1n/1P5P/P1P1QPB1/1K1R2R1 b - - f4f6 g2d5 h4g6 d5a8
3q1rk1/5ppp/p4R2/4p1B1/2BpP3/b2P1Q1P/1r4P1/7K b - - a3e7 f6f7 g8h8 g5e7
2r2rk1/7p/p4n2/1p6/8/P1PQ1N2/qPK3P1/3R3R w - - d3f5 c8c3 c2c3 a2c4 c3d2 f6e4 d2e3 f8f5
r1q5/2p2kb1/2Np1nr1/P1pPp3/2P1Ppp1/5P1p/1P2B1PP/R2Q1R1K w - - g2h3 g4g3 f1g1 c8h3
4r2b/k3q3/pp5p/2pQnb2/P7/2P1BP1P/1P2BKP1/3R3R w - - b2b4 e5g4 h3g4 e7e3 f2f1 e3e2
8/5p2/3k1q2/pQ2R3/3r4/p7/1PP4P/1K6 w - - e5c5 d4d1 b1a2 f6b2 b5b2 a3b2
1rb2rk1/6bp/pn4p1/2BPp3/qp2p3/3B1N1P/PP3QP1/1K1R3R w - - d3e4 b4b3 a2b3 a4e4
1r3rk1/nbq1bppp/p2p4/1p1P3n/4P3/PQ1BB2P/1P4PN/RN2R1K1 w - - e3a7 b7d5 b3c2 c7a7 c2f2 a7f2
3q1rk1/5pp1/r4n1p/p1bp4/1p6/1P1P2QP/1P1BNPP1/3R1R1K w - - d2h6 f6h5 g3g5 a6h6 g5d8 f8d8
r2qk2r/p3ppbp/1n1p2p1/2pP4/5B1P/3BPP2/PP1Q1P2/R3K2R b KQkq - b6d5 d3b5 e8f8 d2d5 d8a5 e1d1
r7/2q1kpbp/2PNp1p1/2QnP3/8/8/2B2PPP/5RK1 b - - g7e5 d6b5 e5d6 b5c7 d6c5 c7a8
rn2r1k1/ppqbnNp1/2p5/3p3Q/3P4/8/PPP2PPb/RNB1R2K b - - d7f5 f7h6 g7h6 h5e8
1r2k1r1/pqp2p1p/2p1p3/3pP3/6b1/Q1P1P3/PP1N1PPP/R3K2R w KQ - a3b3 b7a6 b3b8 e8d7 c3c4 g8b8
3r4/pp2p2p/1kn3p1/1N1Bbp2/1PP5/P5P1/7P/2KR4 b - - a7a6 c4c5 b6b5 d5c6 b5c6 d1d8
3r1rk1/1pb3p1/p1p5/2PnpqN1/P1Q4p/7P/3B2BK/2R3R1 w - - g1f1 e5e4 h2g1 f5e5 d2f4 f8f4
2r3k1/pp1q1rb1/3n2p1/3Qp3/3P2P1/2P3K1/PP1N4/R1B2R2 w - - f1f7 d6f5 g4f5 d7d5 f7g7 g8g7
2r5/p6k/6qN/1p2p3/2b1P2Q/Pn2B2P/1P4P1/6K1 b - - c4e6 h6f5 h7g8 f5e7
r3r3/pp2kpQ1/4b3/3pn1N1/8/2q5/P1PRBPPP/R5K1 w - - a1d1 e5f3 e2f3 c3g7
3r1rk1/pbp2ppp/n7/1pb5/6q1/1B2BN2/PPP1QPPP/R3R1K1 b - - f8e8 b3f7 g8f7 f3e5 e8e5 e2g4
8/pp5p/1k3R1b/n3pB2/8/K1P4P/PP3rP1/8 b - - b6c5 b2b4 c5c4 f5e6 c4c3 f6f2
4r1k1/1p4bp/2p2pp1/p1B1P3/4BP2/3r2P1/bP2R2P/2R3K1 b - - d3b3 e5f6 g7f6 e4d5 c6d5 e2e8
4k2r/p2r1q2/2p1pb2/1pPp1P2/1P1P4/4P1Q1/P5PP/1R3RK1 b k - h8g8 f5e6 f7e6 f1f6 g8g3 f6e6
5r2/p3R1pk/1p6/3r2Pp/PP1B1PnP/2P3K1/8/8 b - - f8a8 e7g7 h7h8 g7a7 d5d4 a7a8
r4rk1/1b4pp/pp6/3Pp3/P1P2p2/1B4Pq/1P1Q3P/R3R1K1 w - - e1e5 f4g3 d2g2 g3h2 g1h1 h3b3
2rqk2r/1p2bp2/p1bpp2p/6pn/3PN3/5NB1/PP2QPPP/2R2RK1 b k - f7f5 e4d6 e7d6 e2e6 e8f8 g3d6
5r1k/4n1pp/1p6/pP5Q/P2pB2K/6P1/2P4P/4q3 b - - g7g6 h5e5 h8g8 e4d5 e7d5 e5e1
r2q1rk1/p1pb1p2/1pnp1n1p/6p1/2PPB2B/2PQ1N2/P4PPP/1R3RK1 w - - f3g5 f6e4 g5e4 d8h4 d3g3 h4g3
r2r2k1/1bq1b2p/p5pB/4pp2/P7/1QNp4/1P4PP/R4RK1 b - - b7d5 c3d5 c7c5 d5e3
r1b4r/p3bpk1/1qp1pp1p/3pN3/2P4Q/1P1BP3/P4PPP/2R2RK1 b - - b6c7 h4g3 g7f8 e5g6 f7g6 g3c7
4r1k1/5pp1/1p4rp/p7/2Q3Nq/P4P2/1P4PP/5RK1 b - - h6h5 g4h6 g6h6 c4h4
8/3bkp2/pr1pp2b/2p4p/4P3/q1N2QPB/P1P1K2P/5R2 b - - f7f5 c3d5 e6d5 f3a3
8/4R3/1p5N/pk3P1p/3B4/P1K5/1P4r1/1b6 w - - c3b3 a5a4 b3c3 g2c2 c3d3 c2c7 d3e2 c7e7
b7/Pk1p4/8/2P2K1p/8/5p2/5B1P/8 b - - b7a7 c5c6 a7b8 c6d7 b8c7 f5e6
br6/6qk/2np3p/pBp2p2/P4P1B/2P5/1P2Q1PP/5R1K w - - e2e6 c6d4 e6d7 a8g2
Q1b2rk1/1r5p/2np2p1/5p2/1p2nPP1/2bRBB2/P3K2P/1R6 w - - f3e4 f5e4 d3c3 c8g4 e2f2 f8a8
8/p6p/1p2p1rk/5p2/2P1bP2/PPQ3P1/1K1R4/4q3 b - - g6g3 d2h2 h6g6 c3e1
r6k/1b1N2pp/pp6/2b1P3/P7/8/BPP3rP/R1BQ3K w - - a2d5 b7d5 d7c5 g2d2 h1g1 d2d1
8/8/7p/1rpk1pp1/R2pr3/1P1RP1P1/2K2P1P/8 w - - c2d2 b5b3 d3b3 d4e3 b3e3 e4a4
2k2r1N/pp1bp2p/5b2/q1p5/3p1Q2/3BP3/PP4PP/R4RK1 w - - e3d4 f6d4 f4d4 f8f1 a1f1 c5d4
1rr3k1/1b2bppp/p3p3/3nq3/4N3/3Q1P2/PPBB2PP/2RR3K b - - d5f4 e4f6 e7f6 d3h7
2k5/1p4q1/p3p1b1/3pP3/2pP1p2/2P2Pr1/PPQ2NP1/5K1R w - - c2e2 g3g2 f1g2 g6d3 g2f1 d3e2
r1b2r2/pp2npp1/1qn1p1k1/3pP1N1/3P3P/P7/1P1Q1PP1/RN2K2R b KQ - f7f6 h4h5 g6h6 g5e6 h6h7 e6f8
2rqrbk1/pp3p2/2p2P1p/6p1/3PN3/P2Q4/1P2R1PP/4R1K1 b - - d8d5 e4g5 d5g5 e2e8 c8e8 e1e8
2r4r/3BBpk1/1p1R4/1P5p/P5q1/8/5PPP/4R1K1 b - - g4b4 d6g6 g7g6 e7b4
Bq5r/5p1p/p2kb3/1ppN1p2/8/6P1/PPP2P1K/3RR3 b - - h7h5 d5b4 d6e7 b4c6
3r4/1Q4Bk/1P2p1bP/2p2p2/2q2r2/8/4R3/1R2K3 b - - e6e5 g7e5 g6f7 e5f4
2k3r1/1bpp1p2/p1n1p3/1p2P2p/3P1p1q/2PB2P1/PP3P1P/R1Q2RK1 w - - d3e4 f4g3 f2g3 h4e4
6k1/4rppp/8/1bN5/3qP3/3P1QPP/r3BPK1/2R5 b - - e7c7 c5e6 f7e6 c1c7
r4rk1/ppq2ppp/1bp1p3/3P2B1/4N3/3n2QP/PP3PP1/3R1RK1 b - - e6d5 e4f6 g7f6 g5f4 g8h8 f4c7
3r4/p7/2p1Qbk1/4Rp1r/6p1/PP2K1P1/8/8 w - - e5c5 f5f4 g3f4 h5c5
r3k2r/p2bppb1/5np1/q1pNn2p/1pB1P3/1P2BP2/P1PQN1PP/1K1R3R b kq - e5c4 d5f6 g7f6 d2d7 e8f8 b3c4
7r/p7/p2kB1p1/2bP1p2/8/6P1/1P2R1Kn/2B5 b - - h2g4 c1f4 d6e7 e6f5 g4e3 f4e3
1r3rk1/3q1ppp/p3p3/3pb1PP/P5R1/1P1N1Q2/2P2P2/2KR4 b - - e5c3 d3c5 d7d6 f3c3
3rr1k1/ppp1qp1p/6pb/3P1b2/2P1p3/PP1B4/1BQ2PPP/R4RK1 w - - f1e1 e4d3 c2c3 e7e1 a1e1 e8e1 c3e1 d3d2
k2rr3/p6p/2p5/q7/2P1pQ2/1P1n4/PB5P/1K1R1R2 w - - f4d2 d3b4 b2c3 d8d2
1r3rk1/3nppbp/2p5/3qP1R1/p2Pp3/P1P5/1N1BQ1PP/1R4K1 b - - f7f6 e5f6 d7f6 g5d5
r3kb1r/1p2p1pp/p7/2qBQ1B1/3n1P2/8/P5PP/1n3R1K b kq - e8c8 d5b7 c8b7 e5c5
4k2r/2pn1pp1/4p2p/q7/1bQP4/5P1P/PrPB2P1/R3KB1R w KQk - d2b4 b2b4 c4c3 b4b1 e1d2 a5c3 d2c3 b1a1
5r1k/pbp4p/1bpq1p2/3r4/3P2N1/P3BP2/1P1Q2PP/4RRK1 w - - e3f4 d5d4 f4d6 d4d2
rn1qk2r/ppp2pp1/3p1bbp/8/3NP1PP/2NB1P2/PPP5/R2QK2R b KQkq - f6d4 d3b5 c7c6 d1d4 d8f6 d4f6
1r1q1rk1/p1pbbppp/Bp3n2/n2PQ1N1/8/8/PPPP1PPP/RNB2RK1 w - - b1c3 f6g4 e5g3 e7g5
1k2rb1r/pppqn1pp/2np1p2/1N3b2/2PN1B2/4Q3/PP2PPPP/3RKB1R b K - e7d5 d4c6 d7c6 e3a7
r5k1/5pqp/3p2p1/2pPn1B1/4P3/1PQ2P1P/2P1B1PK/8 w - - g5f4 e5g4 f3g4 g7c3
r2r4/5k1p/6pP/p1PqPpP1/1p6/8/RQ1B1P2/6K1 b - - d5d2 e5e6 f7e6 b2f6 e6d5 a2d2
1r4k1/pp2ppbp/2n2np1/7q/4P3/PQB1PNP1/1P4BP/2R3K1 b - - f6g4 c3g7 g8g7 c1c6 b7c6 b3b8
2r5/5pk1/1q1p2p1/p1nPp1N1/4P3/2R3PP/P4P1K/2Q5 w - - h2g2 c5d3 c3d3 c8c1
6k1/p6p/4N1p1/8/4p3/4b3/P1P2rPP/1R4K1 w - - b1b3 f2f3 b3e3 f3e3
8/8/2Q3p1/3rq1kp/3bp3/6PB/5P1P/3R2K1 w - - h3g2 d4f2 g1f2 d5d1 h2h4 g5h6
r6r/ppp2k1p/4pnp1/3p1nQ1/1q3P2/2NP3B/P4P1P/2R1R1K1 b - - b4d4 c3b5 d4b6 c1c7 b6c7 b5c7
6k1/p7/3q1p1p/3pnPp1/3Q4/P2r2PP/6K1/4RR2 w - - d4a7 d3g3 g2g3 e5c6 g3g2 c6a7
r1br2k1/ppp1b2p/4pqpB/8/5RQ1/3B4/P4PPP/3R2K1 b - - e6e5 d3c4 g8h8 d1d8 e7d8 f4f6
r3r1k1/pp2qBp1/1b1p3p/5b2/1P2N3/P2Q4/5PPP/R3R1K1 b - - g8f7 e4d6 f7g8 e1e7
4r3/pppkq2p/6p1/4bp2/8/2N4P/PPP1QPP1/4RK2 b - - e5c3 e2b5 d7d8 e1e7
4r3/2p1pkbp/2p1Rpp1/2rp4/P2N1P2/1P1P4/2P3PP/5RK1 w - - e6c6 f6f5 g1h1 g7d4 c6c5 d4c5
r4rk1/1pb1qp2/2p1pNpp/4P3/1n1P2Q1/5N1P/5PP1/2R2RK1 b - - g8h8 g4h4 h8g7 f6h5 g6h5 h4e7
5rk1/1pq3pp/3p1r2/p2P4/P1P1pP2/1PbnB2Q/2B4P/1R4RK b - - d3f4 e3f4 f6f4 h3c3
8/r6k/4b1pP/3pPpK1/2p5/1pP5/1P6/rB3R1R b - - a7d7 b1f5 g6f5 f1a1
3r2k1/1b6/4q1pp/p1RpPp2/P2Q1P1P/1P2P1P1/8/6K1 b - - e6b6 c5c8 d8c8 d4b6
r3k2r/ppp2ppp/n5q1/4p3/3b2n1/1PN3N1/PBPP1PPP/R2Q1RK1 w kq - h2h3 g4f2 f1f2 g6g3 c3e4 d4f2
8/5r2/7k/p2Pp2p/1p2Pqp1/1P1P1PR1/P4QK1/8 w - - f2e2 g4f3 e2f3 f4d2 g2h3 f7f3
2r2rk1/1bqn1ppp/p2bpn2/1p1pN3/3P1P2/1PP2N2/PB2B1PP/R3QRK1 b - - f6h5 e5d7 c7d7 f3e5 d7e7 e2h5
2rqr1k1/pb3p2/1p4pp/n2p4/P1pRnN2/2P2N1P/BPQ2PP1/3R2K1 b - - c8c5 d4e4 d5e4 d1d8
2r2rk1/6pp/3Q1q2/8/3N1B2/6P1/PP1K3P/R4b2 w - - a1f1 f6d6 f4d6 f8f1
3r2k1/1p3p2/bR1P2pB/4p1P1/3r4/3p1BK1/3R4/8 w - - f3g4 e5e4 g3f2 e4e3 f2e3 d4g4
rn1qnrk1/pb2bppp/1pp5/3pPN2/2p2BQ1/6P1/PP3PBP/RN3RK1 b - - b7c8 f5e7 d8e7 g4c8
2r2rk1/pp2bpp1/1qp1p2p/4N3/3PQ3/2P5/PP3PPP/1R2R1K1 b - - f8d8 e5f7 g8f7 e4e6 f7f8 e6e7
r2qr1k1/pp1bbppp/5n2/3p4/1P1P3B/2PQ1P2/P1B3PP/R3KN1R w KQ - e1f2 f6e4 f3e4 e7h4
1k1r3r/ppp5/3b1Q2/8/2P3p1/qP2P3/P3BPP1/R3BRK1 w - - e2g4 d6h2 g1h1 h2e5 f6h8 d8h8
r4rk1/1p6/2p3qb/4p1N1/p1n1Pp1P/P1PR2P1/1PQ2P2/1K4R1 b - - h6g5 g3f4 f8f4 g1g5
r6k/pp4p1/2p1pr1p/6b1/1n1qP1QB/2N4R/PP4PK/R7 b - - f6f4 g4g5 h6g5 h4f2
r2r2k1/pb3ppp/1pn1p1q1/8/3P4/1P3N2/P2QBPPP/2R1R1K1 w - - e2a6 c6d4 a6b7 d4f3 b7f3 d8d2
2krr3/2p3pp/3p2b1/2q3N1/4pp2/P1P4P/2Q1BRP1/1R3K2 w - - b1b5 c5f2 f1f2 e4e3 f2e1 g6c2 e2g4 d8d7
r1b1r1k1/p5pp/1qpb1p2/3pnB2/3B4/1P3N2/P1P2PPP/R2QR1K1 b - - c6c5 d4e5 c8f5 d1d5 f5e6 d5d6
3r4/pQN1nkpp/1b4r1/3p4/8/2P3B1/1q3PPP/3RR1K1 w - - c7d5 b6f2 g3f2 b2b7
5rr1/pb1k1n1p/3pp1q1/2N3N1/1p2P3/1P3P2/P1PQ3P/6RK b - - d7c7 g5e6 c7c8 g1g6
6k1/5p1p/1R2b1p1/3p2r1/1P5q/3BPQ1P/r4PPK/5R2 w - - f3f6 g5g2 h2g2 h4f6
4r1kr/pp1n2p1/2p1b2p/2b1P3/1qP2BP1/3B1P2/PP2Q1KP/3R3R b - - c5d4 d3g6 e8b8 d1d4
r5k1/1R3ppp/p3b1q1/2rpP2P/8/2P2Q2/6P1/1N3RK1 b - - g6g4 f3g4 e6g4 f1f7
r3r1k1/ppp5/3p2q1/3Pb3/2P1pB2/7b/PPB1Q1P1/R4RK1 w - - c2e4 e5d4 g1h1 e8e4
r3r1k1/p1p2ppp/1p1b2q1/8/3P3n/2N2Q1P/PPPB1PP1/4RRK1 w - - f3c6 d6h2 g1h2 g6c6
2rr3k/1bq2p1p/p3pNp1/4B3/8/1B2R3/PP4PP/R5K1 b - - c7c6 f6d5 h8g8 d5e7 g8f8 e7c6
2r1kr2/p3q2p/1p4p1/5p2/1P1BP3/P4P2/6QP/4R2K b - - e7d7 e4f5 e8d8 g2g5 d8c7 e1e7
1r2q3/4bk1p/3Q2p1/1p2Np2/pB6/7P/1P3PP1/6K1 b - - f7g8 d6e6 g8g7 b4e7
r1b1kb1r/pp1ppppp/2n2n2/qN6/4P3/2PQBN2/P4PPP/1R2KB1R b Kkq - a7a6 e3b6 a5b6 b5d6 e7d6 b1b6
r3k3/1bpqb1p1/p1np3p/1pr5/3N4/P2QB2P/1PP2PP1/2KR3R b q - c5d5 d3g6 e8d8 d4e6 d8c8 d1d5 c6e5 d5e5
3q1rk1/p1p2ppp/3b4/1N1n4/2Q1p3/4B3/Pr2NPPP/R3K2R w KQ - c4d5 d6b4 b5c3 d8d5
7r/p5p1/4k2p/2b1Np2/4nB2/5P2/PP4PP/4R1K1 w - - g1h1 e4f2 h1g1 f2d3 g1f1 d3e1
r4rk1/pp2bpp1/1q3n1p/3b2B1/3p4/1P1B2QP/P2N1PP1/R4RK1 w - - g5h6 f6h5 g3e5 b6h6
rn2r2k/pp2b1p1/2p4p/q2p4/3P2P1/2P1B3/P1P1QP2/2KR1B1R w - - e3h6 e7a3 c1d2 e8e2
r3k2r/1pp2ppp/p2p1q2/4p3/1PBnP1Q1/P2P2PN/2P4P/RNB1b2K w kq - c1g5 f6f1 h3g1 e1f2 b1c3 f1a1
5k1r/p1p2pp1/8/2pN3p/6b1/3P4/P1q2PK1/R3Q3 b - - c2d3 e1e7 f8g8 e7d8 g8h7 d5f6 g7f6 d8d3
r1b1r3/ppkn3p/5n2/1B6/4p3/2R2N2/2PP1PPP/5RK1 b - - c7b6 f1b1 a7a6 b5d7 b6a7 d7e8
r5k1/3p1p1p/6p1/8/8/4P3/nrB2PPP/R1RK4 w - - c2e4 a2c3 d1e1 a8a1 c1a1 c3e4 a1a8 g8g7`.split('\n'),
  deflection: `R4r1k/7p/3p4/2pBpb2/8/1pPP2r1/1P2K3/R7 b - - f5d3 e2d2 h8g7 a1a7 g7h6 a8f8
4r1k1/ppp3q1/7p/3pPQ2/8/P2P1R2/1P4PP/6K1 b - - g7e5 f5g6 e5g7 g6e8
4r3/6pk/p6p/5p2/PP3P2/2Q3P1/5q1P/2R4K w - - c3c2 e8e1 c1e1 f2c2
8/8/1pk3p1/p6p/2PK3P/1P4P1/8/8 w - - d4c3 c6c5 c3d3 c5b4 d3c2 a5a4 b3a4 b4c4
2k1r3/pp6/6p1/8/4R3/1P1r1K1P/P2p2P1/3R4 w - - f3f4 g6g5 f4g5 e8e4
3r2k1/5pp1/6bp/8/PP6/2P1QBP1/1q3P2/R5K1 w - - a1c1 d8d3 e3f4 d3f3 f4f3 b2c1
5r2/p1r2knR/1p1Q2p1/3P1p2/2Pn4/1P1B1qP1/P7/6KR b - - c7e7 h7g7 f7g7 d6e7 f8f7 e7e5
6r1/2pk4/4pn2/3Pp1p1/6Pp/2qnQN1P/5PKN/5R2 b - - f6d5 e3d3 c3d3 f3e5 d7d6 e5d3
r1b2rk1/1p2npp1/p3pq1p/2Q5/8/3B1N2/P4PPP/2R1R1K1 b - - e7d5 d3h7 g8h7 c5f8 f6e7 f8e7
8/8/1p3p2/pP5p/1k1p1P2/1P1B2KP/8/8 w - - d3c4 a5a4 b3a4 b4c4 a4a5 c4b5
r4rk1/p4p2/1p3P2/2pp2p1/5qbp/2P2N2/PP2B2P/5RQK b - - g4f3 f1f3 f4e4 g1g5 e4g6 g5h4
5rk1/4qppp/p7/1p3N2/1Pn5/4P1QP/6P1/5RK1 b - - e7e5 f5h6 g8h8 h6f7 f8f7 f1f7
2kr3r/ppp1n2p/2nb1p2/5bp1/4N2B/2PBPN2/PPK2PPP/R6R w - - h4g3 d6g3 h2g3 d8d3 c2d3 h8d8 d3e2 f5e4
8/8/4BRK1/4kP2/8/6p1/8/7r w - - g6f7 h1h7 f7e8 e5f6
r2r2k1/pp3pb1/2p3pp/q4b2/P1P5/1P2RB2/3R1PPP/2BQ2K1 b - - g7c3 e3c3 a5c3 d2d8 a8d8 d1d8
4b3/8/4p3/1p3Pp1/3kB3/P4K2/8/8 w - - f5e6 e8h5 f3g2 d4e4
3r1r2/p4p1k/1p3qP1/2pQn3/1b6/4B1P1/PPP2PB1/2K4R b - - h7g6 d5e4 f6f5 h1h6 g6g7 e4f5
5r1k/bp6/p1p3p1/4p2p/7P/2PRNrP1/PP2RP2/6K1 w - - d3d7 f3f2 e2f2 a7e3
3r1rk1/1R1b2p1/p5qp/2b1Bp2/2Pp4/3B1Q2/P4PPP/5RK1 b - - d7c6 f3c6 g6c6 b7g7
1r2k2r/7p/3pP1pR/q1p1p3/2b1P1P1/2N2P2/1P1Q4/2K4R w k - d2d6 a5a1 c1d2 a1b2 d2e1 b2c3
8/p4R2/3P3k/1pP1b1p1/1P5p/6qb/P2Q2B1/6K1 w - - f7f3 g3h2 g1f1 h2h1 f1e2 h1g2
8/2R5/p2N2p1/8/1p4k1/4n3/PPP2rr1/2K4R b - - e3c2 c7c4 f2f4 c4c2
8/3Qn1k1/6p1/1pN2p1q/pPb1p3/P1P4K/5P2/4R3 w - - h3g3 h5f3 g3h2 f3f2
2kr1b2/ppp2pp1/2n5/4pqNr/4n1p1/3P4/PPP1BPP1/R1BQR1K1 w - - e2g4 h5h1 g1h1 e4f2 h1g1 f2g4
r2qr3/1b4Q1/p1nk1n2/1pbp4/8/2N1P3/PPB2P1P/R1BR2K1 b - - e8g8 d1d5 f6d5 c3e4 d6e6 e4c5
3r2r1/p1kn2B1/Bp5p/2p1p2q/4b3/2Q2N1P/PPP2PP1/R4RK1 w - - g7e5 d7e5 c3e5 h5e5 f3e5 g8g2 g1h1 g2f2
3r1bk1/P3n3/4Pp2/2B2r2/3PR3/4QNqp/6P1/4R1K1 w - - e3f2 h3h2 g1h1 g3f2
2r2q1k/R5pp/1p2Bp2/4nP2/8/6QP/P5PK/8 b - - c8a8 g3g7 f8g7 a7a8
r1bqk3/1pp2p2/p2pnbrp/4p1pQ/P1B1P1N1/2PP3P/1P3PP1/R1B2RK1 b q - e6g7 c4f7 e8f7 g4h6 f7e7 h5g6
2r2rk1/4bpp1/4p1p1/3pN3/1p1P1PQ1/7R/PP4PP/2q2RK1 b - - c1b2 e5g6 b2d4 g1h1 f7g6 g4e6 f8f7 e6c8
3r3r/6Q1/8/4P1kp/2BP2q1/4Pp2/1P5K/8 b - - g5h4 g7f6 g4g5 f6f3 g5e5 d4e5
4r1k1/pppn1p1p/8/3P1R1N/2PP4/1N5P/PP2r1P1/7K b - - f7f6 b3c5 d7c5 h5f6 g8f7 f6e8 f7e8 d4c5
2r1r3/p1p2p1k/2p4N/6bn/2P5/P2P4/1PKN1q2/R2Q2R1 w - - d1h5 f2d2 c2b1 d2d3 b1a2 d3c4
8/1pp1b3/1n2kp2/6p1/p1PPN1P1/1P3K2/P2B4/8 b - - f6f5 d4d5 e6f7 g4f5 a4b3 a2b3
r1bq1rk1/ppp4p/2np2pB/4P3/2P5/2P2p1P/P3B1P1/R2Q1RK1 b - - f3e2 d1d5 g8h8 f1f8 d8f8 h6f8
4rk1r/3Rbp1p/p5p1/8/1qP5/P7/1P3PPP/3QR1K1 b - - b4c5 d7e7 e8e7 d1d8 f8g7 d8e7
8/pb6/8/k2p1p1p/P2PpPpP/1PK3P1/4B3/8 b - - b7a6 b3b4 a5b6 a4a5 b6c6 e2a6
2r3k1/2P2pp1/p2b3p/4qP2/8/3QB2P/2R3P1/6K1 w - - e3b6 e5e1 d3f1 d6h2 g1h2 e1f1
4r1k1/5pp1/1p5p/8/1P5q/P4P2/6P1/Q4RK1 w - - f1d1 e8e2 a1d4 e2e1 d1e1 h4d4
rnb1r1k1/ppp2ppp/3p2q1/8/3Q1p2/P1P2N2/1PP1B1PP/R1B1K2R w KQ - e1f2 e8e2 f2e2 g6g2 d4f2 g2h1 f2f1 h1f1
r2q1r2/ppp2pk1/3p1n2/4p1p1/2B1P3/2NP2Q1/PPP5/2K4R b - - g7g6 g3h3 f8h8 h3f5 g6g7 f5g5
8/k1KN1pp1/P7/1P3P2/2n4p/8/8/8 w - - d7e5 c4e5 b5b6 a7a6 b6b7 e5d7 c7d7 a6b7
rn2r1k1/pp3p2/2p3p1/3p2q1/3P4/P1NBPQ2/1P3P2/5K1R b - - g8g7 h1h7 g7h7 f3f7
r3r1k1/p1p4p/3b4/4p1qN/8/1P1b1Q2/P2P1PP1/B5KR b - - e5e4 h5f6 g8f8 f6h7 f8e7 a1f6 g5f6 f3f6
r3r1k1/pb1nq1b1/1p2pnQ1/2pp2B1/3P4/2P1PN2/PP1N1PP1/R3K2R b KQ - e7f7 h1h8 g8h8 g6f7
1r6/2pp1kbp/q3p1p1/6P1/5N2/2PKPP2/5R1Q/B6R w - - c3c4 b8b3 d3e2 a6c4 e2d1 b3b1
3r4/p1q2pkp/6pN/2r1n3/4RQ2/P5PP/5PK1/4R3 b - - e5d3 h6f5 c5f5 f4c7
5k2/8/1p3bp1/p1pB2r1/2P3PK/PP6/4R3/8 w - - e2f2 g5f5 h4g3 f6h4 g3h4 f5f2
7k/pp5p/8/8/5P2/4pKNP/PPn4r/2R5 w - - g3e2 h2f2 f3e4 f2e2 e4d3 e2d2
2k3r1/p1qb3r/P3pQnp/1p1pPp2/1RpP1Pp1/2P5/2P3P1/1RBB2K1 b - - c7d8 b4b5 d7b5 f6e6
8/8/1p2R3/1P4p1/1K3pP1/2rk1P2/8/8 b - - d3d4 e6d6 d4e5 b4c3 e5d6 c3d4 d6e6 d4e4
r3q1k1/bQ3pp1/p1p4p/Pb6/5B2/2P3NP/1P3PP1/3R2K1 w - - d1d7 e8e1 g1h2 a7f2 b7a8 g8h7
1r6/2nk2p1/p2N1p2/1pP2P2/2pP2P1/P2b2K1/1P6/4R3 b - - c7e8 d6e8 b8e8 c5c6 d7d8 c6c7 d8c7 e1e8
8/2k4p/p3Pp2/1p6/1P1Kp3/P7/6PP/8 b - - f6f5 g2g4 f5g4 d4e4
2kb4/p7/2p4p/1pN2pp1/2bQ4/q3P2P/2B2PP1/3K4 b - - c8c7 d4d7 c7b6 d7d8
3r4/3q1p1n/p1pp3k/1p2pPb1/1P1nP1Q1/P1NP4/1NP2KP1/R7 b - - d8g8 a1h1 h6g7 f5f6 h7f6 g4g5 g7f8 g5f6
r3k2r/1pqbbpp1/p1n1p3/3p4/2PNP1B1/1PN1B3/P5PP/2RQ1RK1 w kq - e4d5 c7h2 g1f2 e7h4 f2e2 h2g2
5rk1/4bp2/1q1p2p1/rNpP2N1/P3PPRP/1P6/1Q6/1K6 b - - c5c4 g5e6 f7e6 g4g6 g8f7 b2g7 f7e8 g6e6
8/5pk1/1p4b1/1P2N2p/2P1PRK1/r7/8/8 w - - g4g5 f7f6 f4f6 a3g3 g5h4 g7f6
3b4/1p3k2/p2P4/1PP3p1/2PBpp2/8/5KP1/8 b - - f7e6 c5c6 b7c6 b5a6 e6d6 a6a7
8/6p1/1kp1n1b1/1p2P1P1/p3N1B1/P3K3/1P6/8 b - - g6f7 g5g6 f7g6 g4e6
8/1p6/p4kp1/5p1p/4r2P/PP1Kp1P1/2P1R3/8 b - - f6e5 e2e3 e5d5 c2c4 d5d6 e3e4
2q4r/1p2bkpb/r1n1pn2/pN1p2P1/P7/2PP3P/1P3QB1/R1B2RK1 b - - h7d3 g5f6 g7f6 b5d6 e7d6 f2f6 f7e8 f6h8
2k4r/ppp2p1p/4p3/5p2/PbP2P2/1Q3BPq/P2r1R1P/R5K1 b - - b4c5 b3b7 c8d8 b7b8 d8e7 b8c7
5rk1/3b1p2/5Q1p/3pq3/4r3/1P2N1R1/6PP/6K1 b - - d7g4 g3g4 e4g4 f6e5 g4e4 e5g3
1k1r3r/1p1b2pp/p1pqpp2/P7/7P/4Q2N/5PP1/1R3RK1 b - - e6e5 b1b7 b8b7 e3b6 b7a8 b6a6
7R/8/4knK1/1r6/5P2/8/8/8 b - - f6e4 h8e8 e6d5 e8e5 d5c6 e5e4
7r/1k3Rpp/4N3/1p2p3/2p5/2P1b3/RP4PK/3r4 b - - b7c6 a2a6 e3b6 f7c7 c6d5 a6b6
2k4r/2q3p1/p1p1ppN1/P2p4/3Pn3/2P1P2r/2Q2PP1/RR4K1 w - - g6h8 c7h2 g1f1 h2h1 f1e2 h1g2
8/1k6/1p5b/p3pp1p/4r3/Pn1K3P/NPR2P2/3R4 w - - c2e2 b3c5 d3c2 e4e2
1r3qk1/p1Q1R2p/2p3p1/3p1b2/2r5/1P3P2/P5PP/4R1K1 b - - c4c2 e7g7 f8g7 c7b8 g7f8 e1e8 f8e8 b8e8
r1b2rk1/p5pp/2p1p3/3pn3/1P6/P1NBP3/2P2qPP/R2Q1R1K b - - f2e3 d3h7 g8h7 f1f8
2b2rk1/p1p1qppp/2B5/2nQP3/8/2N5/P1r2PPP/2R2RK1 b - - c8e6 c1c2 e6d5 c3d5 e7e5 c2c5
r1b3k1/3p1Qp1/p1pNp2p/2qnP3/8/3P4/PPP3PP/R6K b - - g8h7 d6e8 c5e7 e8f6 d5f6 f7e7
5r2/6pk/3q1brp/p2p1Q2/3B4/4P3/PP5P/4RR1K w - - e3e4 f6d4 f5f8 g6g1 f1g1 d6f8
8/5p1p/2p1p3/p7/1kBK2PP/8/8/8 w - - g4g5 e6e5 d4d3 e5e4 d3e3 b4c4
5r2/4p1k1/p2pQp2/qp1P4/7N/8/PPP5/1K6 b - - f8h8 e6e7 g7h6 e7f6 h6h5 f6h8
6k1/2Q3pp/4bb2/p1B4q/2P1p3/8/PrP1B2P/2KR4 b - - h5e2 d1d8 f6d8 c7d8 g8f7 d8e7 f7g6 e7e6
4k3/2p5/p1p3p1/P1BnKp1p/1P3P1P/8/8/8 b - - e8f7 b4b5 c6b5 e5d5
5rk1/2bB3p/pp4p1/2p5/2Pp4/PP1P4/5RQP/2B1q1K1 w - - f2f1 c7h2 g1h2 f8f1
r3k2r/1q2b3/p3p3/3pPpB1/2PP2n1/3Q1N2/1P3PP1/R3R1K1 w kq - c4d5 h8h1 g1h1 g4f2 h1g1 f2d3
5R2/p1kq2p1/2p1r1p1/PpPp2B1/1P5P/2P4Q/8/6K1 w - - f8d8 e6e1 g1g2 e1g1 g2g1 d7h3
5r1k/1p4q1/p2r2p1/5p1p/P1BbpQ1R/1P5R/2P3PP/7K b - - d4e5 h4h5 g6h5 h3h5 g7h7 f4e5
6k1/p4rpp/8/2N1p3/3nP2q/1P1P3P/1PP1Q1P1/5RK1 w - - e2g4 h4g4 h3g4 d4e2 g1h2 f7f1
6R1/7p/4ppp1/4P1k1/q4rP1/7P/3Q3K/8 b - - f6e5 d2d8 f4f6 h3h4 g5g4 d8f6
6R1/2p1kp2/1p1pr2p/p2K3P/P2P4/2P5/1P6/8 b - - f7f5 g8g7 e7f8 d5e6 f8g7 e6f5
r4rk1/1b3ppp/2p2b2/p2ppP2/4P1Q1/1PBP2RP/P2N1qP1/R6K w - - d2f3 h7h5 g4h5 f2g3
r1r5/4nN1k/4p1pp/4N2P/4Pq2/2Q5/PR6/1K4R1 w - - c3g3 c8c1 g1c1 f4g3
6k1/5pp1/7p/8/2pq4/5QPP/P3rP2/1R4K1 b - - d4d3 b1b8 g8h7 f3f7 e2e1 g1h2
4b3/1R3pk1/4p1pp/2P1b3/1p1rP3/3BR2P/6P1/7K w - - g2g3 e8c6 b7b6 d4d3 e3d3 c6e4 h1g1 e4d3
1k1r3r/pp4pp/2p1Bn2/q7/8/b1P1B1QP/P4PP1/1R4K1 b - - a5c7 e3a7 b8a7 g3c7 d8d1 b1d1
1r2bk2/5pr1/p2p4/2pP2qp/2P1Q2P/8/P3R1B1/5R1K b - - g5g6 e4e7 f8g8 e7e8 b8e8 e2e8 g8h7 g2e4
6k1/3q1pp1/4p1np/Q3P3/1R3n2/P4N1P/1P3PP1/3r1BK1 w - - a5b5 d7b5 b4b5 f4e2 g1h2 d1f1
5rk1/p5pp/2b1p3/4P3/8/4QP1P/PPq5/R4KR1 w - - a1c1 f8f3 e3f3 c2c1 f1f2 c1g1 f2g1 c6f3
r1q2r2/pp2npkp/2Pp1np1/8/3QPBP1/2N4P/PP5K/R4B2 b - - e7c6 f4h6 g7h6 d4f6
5r2/5p1k/2pq2p1/1p1p3R/5R2/2PQ3P/1r3PP1/6K1 b - - h7g7 d3d4 f7f6 d4a7 f8f7 h5h7 g7h7 a7f7
5k2/1p6/p3p2Q/3pP3/PP1nq1r1/6B1/6P1/3R2K1 b - - f8f7 d1f1 d4f5 h6f6 f7e8 f6e6
2N5/1p5p/6p1/PPnk1p2/8/5P1P/2R3PK/r7 b - - a1a5 c8b6 d5d4 c2c4 d4d3 c4c5
rr4k1/2q1ppbp/2Pp2p1/1B6/N1P1nPn1/1p4P1/6KP/1RBQR3 b - - f7f5 e1e4 f5e4 d1g4
4r1k1/p5b1/5r2/2pPp1QP/1p2q1N1/8/PP3P2/R5K1 b - - e4f5 g4h6 f6h6 g5f5
4r2k/6p1/7p/p7/Pp1p1PQ1/6P1/2q2N1P/3R1K2 w - - g4d7 e8e2 d7d4 e2f2 d4f2 c2d1
r1bq1r2/pppnpkbp/3p1np1/8/3PP3/1QP2N2/PP3PPP/RNB2RK1 b - - e7e6 f3g5 f7g8 g5e6
r2q1rk1/pp2B1b1/3p2pp/3N3n/4P3/3B1n1P/PP3P2/1R1QR1K1 w - - g1g2 f3e1 d1e1 h5f4 d5f4 d8e7
2r2rk1/6p1/pq2pb1p/1p6/3PQ3/P1PB1R2/6PP/R5K1 b - - c8c3 e4h7 g8f7 f3f6 f7f6 a1f1 f6e7 h7g7
2kr3r/Q1pb2p1/1p6/1P1qpp2/3Pp3/P3P1Pp/4BP1P/RR4K1 b - - e5d4 b1c1 d5b7 c1c7 c8c7 a1c1 c7d6 a7b7
8/8/1p1P1k2/2n1N1r1/5K2/5P2/8/3R4 w - - d6d7 c5e6 f4e3 g5e5
8/8/1R3pkp/5N1p/1P2pK2/2b4P/5PP1/1r6 w - - b4b5 c3e5 f4e4 b1b4 e4d5 g6f5
6k1/1b1q2pp/p5r1/3p1pP1/2rP4/P4Q2/3B3P/1R3RK1 b - - c4d4 b1b7 d7b7 f3f5 h7h5 f5g6 d4g4 g1f2
r3r1k1/p1p2p2/1p1q2pp/1P6/2Q1PnR1/5P2/1B3P1P/R6K b - - f4d3 g4g6 d6g6 c4d3
r1b1k2r/ppppbppp/1q3n2/1N2R3/5P2/4PB2/P1PB2PP/1Q3RK1 b kq - d7d6 d2a5 b6a5 b5d6 c7d6 e5a5
6rk/6b1/5Q2/p3P1Pp/3q3P/P5B1/1P1p2PK/1B6 w - - f6g6 d4h4 g3h4 g7e5 g2g3 g8g6
4rr1k/2q3pp/1p1b4/p2b1p2/5P2/P2PB2P/1PB1Q1P1/R4RK1 w - - e2f2 e8e3 f2e3 c7c2
5n2/p1q3k1/6r1/4P2Q/2pP4/2P4R/P5P1/6K1 b - - g7f7 h3f3 f7g7 f3f8 g7f8 h5g6
8/1p6/p1k1ppp1/2P4p/PPP1KP1P/8/5P2/8 w - - f2f3 a6a5 b4a5 c6c5 e4d3 c5b4
5k2/pp4bQ/2p1np2/3p1B2/7B/2P2KPq/PP3P2/7r b - - h3h2 f5e6 h1f1 h7g8 f8e7 g8g7
3rr3/p1bq1p1k/6p1/4PpQp/2BB3P/1P2P1P1/P4P2/R5K1 b - - c7e5 d4e5 e8e5 c4f7 d7f7 g5d8
rn2kr2/p4pQp/2p5/1p6/3P4/1KB5/PPP4q/R5N1 b q - a7a5 a1e1 e8d7 g7f8 a5a4 b3a3
4r1k1/1p3ppp/p5r1/4b3/7q/1Q2BP1P/PP4P1/1R2R2K w - - e3g1 g6g2 h1g2 h4g3 g2f1 g3h3
r7/pp3pk1/2p2n2/3p3p/5Qbq/1B6/PPP1rN2/R4KR1 w - - g1g4 f6g4 f1e2 a8e8 e2d2 h4f2 f4f2 g4f2
8/pp1q3p/5k2/1PP2pp1/P2bp3/1B6/3Q2PP/7K b - - f5f4 c5c6 d7d6 c6c7 d6c7 d2d4
2r1k2r/1b3ppp/p3p3/1p2q1B1/3bN3/P1PB3P/1P2Q1P1/3R3K b k - d4b6 e4d6 e5d6 d3b5 d6c6 b5c6
3R4/1kp3pp/1p3b2/p2B1n2/8/2P3BP/Pr4PK/8 b - - c7c6 d8b8 b7a6 d5c6
2r3k1/1p4p1/4p2p/4P3/1p2R3/1P4K1/P2r2PP/R7 w - - e4b4 c8c3 g3h4 d2g2
r2qnrk1/1b4pp/2p1Rb1B/1p6/p3N3/3P2QP/PPP2PP1/R5K1 b - - f8f7 e6e8 d8e8 e4f6 g8h8 f6e8
2b3k1/2r1r1pp/4P3/3pR1PP/q5B1/1pP5/1P1Q4/2K1R3 w - - d2d5 a4a1 c1d2 a1b2 d2e3 c7c3
3R1bk1/pp3b2/3P1P2/8/2p5/7p/PPK5/8 b - - h3h2 d8f8 g8h7 f8f7
2R5/1p4pk/p2p3p/3P4/PP2pr2/2Q2PqP/6P1/6K1 b - - e4f3 c3c2 g3g6 c8h8 h7h8 c2g6
N1bkr3/Bp1p1ppp/8/7n/2P5/5P2/P3qPPP/3R1RK1 b - - e2a2 a7b6 d8e7 f1e1 e7f6 e1e8
5rk1/1p1b1r2/p1n1p1p1/3pP1qp/3P1NP1/1P2QRKP/P7/1B3R2 w - - f4g2 h5h4 g2h4 g5e3 f3e3 f7f1
6k1/5pp1/p3P1p1/1p6/2p5/P2r2q1/1P2Q1P1/6KR b - - g3e3 e2e3 d3e3 h1h8 g8h8 e6f7
2k5/ppp5/7p/4b3/3r1ppP/8/PPKNrPPB/3R3R w - - h1e1 d4d2 d1d2 e2e1`.split('\n'),
  mateIn3: `3Q4/8/6p1/1p3pkp/8/2P4P/6PK/q7 b - - g5f4 d8d4 f4g5 h3h4 g5h6 d4h8
8/4R2p/3p1kp1/2pP4/7P/8/1rr3P1/4R2K b - - f6f5 e7f7 f5g4 e1e4 g4h5 f7h7
6k1/p2Q4/3p2p1/8/3qPn2/5P2/PPR3PP/6K1 w - - c2f2 f4e2 g1h1 d4d1 f2f1 d1f1
q4b1r/pp2k1pp/2np1pn1/3Q4/4P1bB/5N2/PPP2PPP/2KR3R b - - g4f3 d5d6 e7f7 d6d5 f7e8 d5d7
r4r1k/1b2N1pp/p7/1p3p2/1P2pN2/8/P1n1RPPP/3R2K1 b - - c2b4 f4g6 h7g6 e2e3 f5f4 e3h3
6k1/p6p/Pp1Q2p1/1P3p2/2P2P2/4r1KP/6P1/3R2q1 w - - g3h4 g1f2 h4g5 f2g3 g5h6 g3h4
4r1k1/p2q2pr/5p2/2p5/5Q1B/2P2B1P/PP4RK/8 w - - h4f6 d7h3 h2g1 h3h1 g1f2 h1e1
3R2k1/1rp2pp1/p1p1q1bp/8/4p3/P1B1Q3/1PP2PPP/6K1 b - - g8h7 d8h8 h7h8 e3h6 h8g8 h6g7
8/8/8/8/6pp/5pkP/6P1/6K1 w - - h3g4 f3g2 g4g5 h4h3 g5g6 h3h2
r4rk1/ppp2pp1/4b1q1/6R1/5Q1R/6P1/P1P3PP/6K1 b - - g6c2 g5g7 g8g7 f4h6 g7g8 h6h8
r3kb1r/5ppp/p4n1q/1p3P2/3BB1Q1/8/PPP3PP/3RR1K1 b kq - f6g4 e4c6 e8d8 d4b6 d8c8 e1e8
5b1r/ppQ1kppp/5n2/1q1p4/8/4PbBP/P4P2/2R1K1R1 b - - f6d7 c7d6 e7d8 c1c8 d8c8 d6c7
r1bq2rk/4bp1p/p2p4/2p1pn2/1p6/3PB2R/PPPNQ1PP/4NRK1 b - - f5e3 h3h7 h8h7 e2h5 h7g7 f1f7
2rb2k1/p4ppp/1p1P4/8/3Q2N1/7P/PP2r1q1/K5R1 b - - g2e4 g4h6 g8f8 d4g7 f8e8 g7f7
8/4Q1k1/4P2p/p1K3p1/4B3/1P2P3/q1P2r2/5q2 b - - g7g8 e7h7 g8f8 e6e7 f8e8 e4c6
2k1r3/bpp2pB1/p6p/P2p4/3P2PP/2P1nr2/1PQ4R/RN1K4 w - - d1c1 f3f1 c1d2 e3c4 d2d3 f1f3
Q2k3r/p2nb1p1/4R1Bp/2q5/5B2/7P/r1P2PP1/6K1 b - - c5c8 f4c7 d8c7 e6c6 c7d8 c6c8
8/8/6pp/8/6K1/6PP/6k1/8 w - - g4h4 g2f3 g3g4 f3f4 g4g5 h6g5
8/5pk1/R4pp1/8/8/2P1Q1Pr/1P3PK1/3q4 w - - g2h3 d1h1 h3g4 h1h5 g4f4 h5f5
r3r3/pp6/2n1bkpQ/q2p2P1/3n4/2N5/PP2BP2/R3K2R b KQ - f6e5 h6h2 e5f5 e2d3 f5g5 h2h4
rn1q1r2/ppp3kp/4B3/2b5/2P5/P4b2/1P2QP1P/RN3KR1 b - - g7h8 e2e5 f8f6 e5f6 d8f6 g1g8
r3r3/2q1b1pk/p3P1Np/5Qp1/8/3p4/PPp2P2/2R1R1K1 b - - d3d2 g6f8 h7g8 f5h7 g8f8 h7h8
5b1r/2pk1p1p/Q5p1/1p2q3/3nb3/1BN5/PPP2PPP/R4RK1 w - - b3f7 d4f3 g2f3 e5g5 g1h1 e4f3
5b1r/R4p1p/1q3k2/3K2p1/4p3/2N1P1Q1/5PPP/7r b - - b6a7 c3e4 f6e7 g3d6 e7e8 e4f6
8/6kp/4pR2/p3P3/3r1P1K/rp6/8/5R2 b - - h7h6 f1g1 g7h7 h4h5 b3b2 f6h6
r7/1pq4p/p1kbQ1p1/3p1p2/PPbB4/6P1/2R4P/6K1 b - - c7d7 c2c4 d5c4 e6c4 d6c5 c4c5
2kr1b1r/1pp1ppp1/p1nq4/6N1/3Pb1p1/2P1B2P/PP1QBP2/R4RK1 w - - g5f7 d6h2 g1h2 h8h3 h2g1 h3h1
r4rk1/1p5p/p2p1p1Q/3Nn1R1/4P1p1/3B4/PqP3PP/5R1K b - - f6g5 d5e7 g8h8 f1f8 a8f8 h6f8
4n2r/p3pk2/3p1p2/1qpPP2p/2N5/Pr4R1/1P1Q1K2/6R1 b - - b5c4 e5e6 f7f8 d2h6 h8h6 g3g8
B6r/2q5/1k5n/2p2p1p/Rp2P1pP/1P6/5PPb/R6K b - - h2e5 a4a6 b6b5 a8c6 c7c6 a1a5
5rk1/r5p1/3qp1B1/pp1p1pR1/2b2P1Q/P1p4P/7K/6R1 b - - f8f6 h4h7 g8f8 h7h8 f8e7 h8e8
6k1/pR6/2p3R1/2b5/2q3p1/2Nr4/PP3rP1/4Q1K1 b - - g8f8 b7b8 d3d8 b8d8 f8f7 e1e8
r3kb1r/pp4p1/q4P1p/3pp2P/3N1K2/2P2P1R/PP4P1/1R1Q4 w kq - f4e5 a6d6 e5f5 d6f6 f5g4 f6g5
5Q2/8/3pp1pk/1b1p3p/p1qP4/p7/2r3PP/KR6 b - - h6g5 h2h4 g5g4 f8f3 g4h4 f3f4
1r6/1rq1ppk1/3pR1pp/p1pP4/P1P5/1P1Q2R1/5PPP/6K1 b - - b7b3 e6g6 f7g6 d3g6 g7h8 g6h6
8/1N6/2p3k1/6pp/1P6/R2N1K1P/P3r1r1/8 w - - b7c5 g6f5 a3a5 g5g4 h3g4 h5g4
6k1/p4pP1/4p2Q/8/3Bn2P/1r3K2/2q5/3R3R w - - d4e3 c2f2 f3e4 f2f5 e4d4 f5d5
7k/pp2P1p1/5q1p/8/1Q6/P2Pp3/1P5P/5K2 w - - f1g2 f6f2 g2h3 f2f3 h3h4 g7g5
2r1k3/pR1b1pb1/2pp2pq/5p2/Q1PP1Nn1/2N1P1P1/P4PBr/1R4K1 w - - b7d7 h2h1 g2h1 h6h2 g1f1 h2f2
1r2r1k1/3nbppp/p1q1p3/3pR2Q/3B4/3B4/PPP2PPP/R5K1 b - - g7g6 h5h7 g8h7 e5h5 h7g8 h5h8
b2rk2r/1q2b1p1/ppnppnQ1/8/2P5/1P2PNPp/PB1RBP1P/3R2K1 b k - e8f8 f3g5 c6e5 g5e6 f8g8 g6g7
5bk1/5R2/p6P/1p1q2r1/3p4/2P5/P4QP1/6K1 b - - f8c5 h6h7 g8h8 f2f6 g5g7 f6g7
1Q6/7p/p3rpk1/1p1p4/1P3PpB/n3Pq2/5P1P/6K1 b - - a3c4 b8g8 g6h6 h4g5 f6g5 g8g5
4Q3/5ppk/3p4/3qbB2/8/7P/3p4/4rRK1 b - - h7h6 e8h8 h6g5 h3h4 g5f6 h8d8
7k/2p3pp/p1Qp4/2bN1qB1/8/5N2/PP2rPPP/R5K1 w - - a1e1 e2e1 f3e1 f5f2 g1h1 f2e1
r3k1nr/pp1b1ppp/2nB4/1B1N4/Q2P4/7P/Pq1NKP2/8 b kq - e8c8 d5b6 a7b6 a4a8 c6b8 a8b8
6k1/pp2rnp1/2p5/3p3B/3P2Q1/1P6/PKPq4/5R2 b - - f7h6 f1f8 g8f8 g4c8 e7e8 c8e8
8/6k1/5Rp1/1pPK4/pB1P4/P6q/5P2/8 w - - f6d6 h3f3 d5e6 f3f7 e6e5 f7f5
r3r1k1/7p/1q3Bp1/p2bPp2/3P3Q/1p6/5P2/R3K1R1 b Q - d5f7 h4h7 g8h7 g1h1 h7g8 h1h8
8/p2R1k2/1p3p2/7p/4Bqrn/P1P5/2P2PP1/4R1K1 b - - f7g8 e4d5 g8h8 e1e8 g4g8 e8g8
5r2/p6k/2p3pP/3rq3/8/2P5/P1P5/1K1Q2RR w - - d1e1 f8b8 b1a1 d5d1 e1d1 e5c3
r2q1rk1/1b2b1pR/p3p3/1p2n3/4N3/3BpPP1/PP4K1/2RQ4 b - - g8h7 e4f6 h7h6 d1h1 h6g5 h1h4
1r6/p7/6kp/5pq1/1B1Qp3/P2p2N1/2rR1P2/2K4R w - - c1d1 g5d2 b4d2 b8b1 d2c1 b1c1
5rk1/2p1q2p/7r/4R1n1/1p1Pp3/4P3/1PB3PP/2B2RK1 w - - e5e7 g5h3 g2h3 h6g6 g1h1 f8f1
6k1/R4pp1/2p1q1rp/3p4/3P3r/P3P2P/4QPPK/6R1 w - - a3a4 g6g2 g1g2 e6h3 h2g1 h3h1
r1b1q1rk/pp2pQ2/3pP1p1/2pP2P1/3b3N/2N4R/PP4K1/R7 b - - e8f7 h4f5 f7h7 h3h7 h8h7 a1h1
1R1Q4/6k1/1P6/4p2p/N3Pp1n/5PpP/6r1/R5K1 w - - g1h1 g2h2 h1g1 h4f3 g1f1 h2f2
2r1b1k1/6p1/1q2p1NP/p3N3/1b1p4/1P2RQ1P/5P2/6K1 b - - d4e3 h6h7 g8h7 f3h5 h7g8 h5h8
Qn3rk1/p3R1pp/8/1p3n2/3q4/2N5/PP2K1PP/R7 w - - a8e4 f5g3 h2g3 f8f2 e2e1 d4d2
3r1rk1/pp1qbppp/8/8/3B4/2P3R1/P2Q2PP/5RK1 b - - e7c5 g3g7 g8h8 g7g8 h8g8 d2g5
r2qkb1r/pp4p1/n2pP3/4p3/2P1Np2/8/PP3PKB/R2Q1R2 b kq - d8h4 d1a4 b7b5 a4b5 e8d8 b5d7
5rk1/ppp2pp1/3p3p/7r/3QP1q1/5bB1/PPB2PP1/R4RK1 w - - d4d3 h5h1 g1h1 g4h3 h1g1 h3g2
r4rk1/5p1p/3p2pQ/q1pP1P2/1pn1P3/7P/PP4P1/1R3R1K b - - g8h8 f5g6 f7g6 f1f8 a8f8 h6f8
8/1p2Nkpp/p6r/8/PPR1Pp2/5P2/3r3P/2R4K w - - e7d5 d2h2 h1g1 h2h1 g1g2 h6h2
4r1k1/p1P3pp/3N1nb1/3P4/3q4/5Q2/PPP3P1/5RK1 w - - f1f2 e8e1 g1h2 d4h4 f3h3 f6g4
4r3/6pk/b6p/p4p2/3p1Pn1/1B3N2/PP4P1/2R1K2R w K - e1d1 g4f2 d1c2 a6d3 c2d2 e8e2
r1b1qknN/pppnbppp/8/3N3Q/3P1p2/8/PPP3PP/R1B1KB1R w KQ - d5c7 e7h4 e1d2 e8e3 d2d1 e3e1
r2q1rk1/p3N2p/3p2p1/2p3Q1/1p1bP3/3P4/PPP2PP1/2Kb1B1R b - - g8g7 h1h7 g7h7 g5g6 h7h8 g6h6
8/8/p1Q2k1p/6p1/3P4/2P1p2P/6PK/4q3 b - - f6f5 g2g4 f5f4 c6f6 f4e4 f6f5
1k3r2/7R/2B1p2r/1p2B1p1/1qpP2n1/6P1/1P3P2/5RK1 b - - b8c8 c6b7 c8d8 e5c7 d8e8 b7c6
rnbqr1k1/pp1nb1pp/2p1pp2/3pN2Q/3P4/1P1BP3/PBPN1PPP/R4RK1 b - - d7f8 d3h7 f8h7 h5f7 g8h8 e5g6
Q1kr3r/1pp1bp2/3p2p1/3Pq3/2B1Pnp1/2N2P2/PPP4P/1R3K2 b - - c8d7 c4b5 c7c6 b5c6 b7c6 a8c6
8/8/p1pk2p1/1r5p/3p4/RB3p1n/P4P1P/4R2K w - - e1f1 b5g5 b3d1 g5g1 f1g1 h3f2
8/R4p1p/3n2p1/3pk3/6P1/3K1P2/2P1N2r/8 b - - f7f5 f3f4 e5f6 g4g5 f6e6 e2d4
2r1r2k/pp3Q1p/3b2pB/5p2/4nP2/7R/PP2B1PK/4q3 b - - e8g8 f7h7 h8h7 h6f8 e1h4 h3h4
1r6/pp2kpp1/2n1p1n1/3p2PQ/5P2/2PqP3/PP1N4/2KR3R w - - h5h7 c6b4 c3b4 b8c8 d2c4 c8c4
2kr1r2/p3p2p/1qp1p1pQ/8/1pPNn3/8/PPP2PPP/3R1RK1 w - - d4e6 b6f2 f1f2 d8d1 f2f1 d1f1
2R5/p4ppk/1b2rr2/6Qp/3p4/P4PBq/1P3PRP/5K2 b - - f6f5 g5g7 h7g7 g3e5 g7h7 c8h8
5r1k/p4pR1/4p3/2Qp4/3P1q1K/1P6/P7/6R1 w - - g7g4 f4h2 h4g5 f7f6 g5g6 h2h7
2r3k1/5ppp/Q1nRp3/1Nq5/5n2/5P2/PP2K1PP/3R4 w - - e2e1 c5e3 e1f1 e3e2 f1g1 e2g2
2r2rk1/1b3p1p/1q2pbpQ/p2n4/PpBN4/1P2P3/5PPP/B1RR2K1 b - - f6g7 h6g7 g8g7 d4f5 g7g8 f5h6
3R2rk/p4pnp/4p2B/1p2P1Q1/2r1b3/P7/KP3P1q/8 b - - e4g6 d8g8 h8g8 g5d8 g7e8 d8e8
6k1/6pp/2Q1pr2/p1P5/4p3/1P6/P3BqPP/3R3K b - - f2e2 d1d8 f6f8 c6e6 g8h8 d8f8
k7/2Q4p/p2N4/2p5/6q1/1P2p3/P1P3K1/6R1 w - - g2f1 g4f3 f1e1 f3f2 e1d1 f2d2
5Q2/p7/1p4pk/2q4p/8/7P/P5P1/5K2 b - - h6g5 h3h4 g5g4 f8f3 g4h4 f3f4
6k1/1R5p/p1B2Pp1/P1B1P1P1/5n2/7b/7r/5K2 w - - f1e1 f4d3 e1d1 h3g4 c6f3 g4f3
5Q2/7p/2q3pk/1p6/pPr4P/P5P1/2p2R1K/8 b - - h6h5 f2f5 g6f5 f8f5 h5h6 f5g5
2r3k1/2p3p1/1p1p4/pK1P4/P2qr3/1BR5/1PP2P2/R4Q2 w - - c3c4 d4d5 c4c5 e4b4 b5a6 c8a8
r1b3k1/pp1p2pp/3q4/3Nn3/3Np1n1/4P3/PPPQB1PP/5RK1 w - - d4b5 e5f3 f1f3 d6h2 g1f1 h2h1
1k1r4/1b3p2/pP5q/2Q1n1p1/2PrP1P1/5PP1/4B1K1/R2R4 b - - d4d1 c5c7 b8a8 a1a6 b7a6 c7a7
6k1/bp6/8/p5pp/2Pr4/PP2p1PK/1R3r2/2B1RB2 w - - b2e2 d4h4 g3h4 g5g4 h3g3 a7b8
r1bqk2r/1pp2pp1/1b6/pP1PNn2/P1BP4/2P3p1/5PP1/RNBQ1RK1 w kq - d5d6 h8h1 g1h1 d8h4 h1g1 h4h2
r1b2r1k/1p3pp1/p1pNpN1p/4P3/6Q1/8/Pq2nPPP/1R1R1K2 b - - b2e5 d6f7 f8f7 d1d8 f7f8 d8f8
6k1/p4pp1/7p/5q2/7n/1PP3PK/P3QP1P/5B2 w - - h3h4 g7g5 h4h5 g5g4 h5h6 f5g6
rnb1k2r/2p1np2/p6p/1Nb1q3/Q5p1/2PBB3/PP3PPP/R4RK1 b kq - c5e3 b5d6 e8f8 a4e8 f8g7 e8f7
8/6R1/4pP2/R5Pp/1P2k3/6rP/4r1P1/6K1 w - - f6f7 e2g2 g1f1 g2g1 f1f2 g3g2
2q2rk1/1p2p3/p2pb1pB/8/1n2P1P1/1Nr2P2/P1P4Q/1K1R3R w - - h6d2 c3b3 a2b3 c8c2 b1a1 c2a2
3r1rk1/1p2npp1/p1q1p2p/8/1P1p3Q/P1N3RR/2P2PPP/6K1 b - - d4c3 g3g7 g8g7 h4h6 g7g8 h6h7
8/8/N1BQ4/6p1/3k1p2/2b3n1/2K5/4q3 b - - d4e3 d6d3 e3f2 d3f3 f2g1 f3g2
5rk1/p5pp/4p3/2P1P3/2qp1B2/1Rn5/PQ4PP/4R1K1 w - - f4d2 c4f1 e1f1 c3e2 g1h1 f8f1
r1bk1bnr/pp1pqpp1/2n4p/1NpQ4/2B1PB2/5N2/PP3PPP/R3K2R b KQ - g8f6 f4c7 d8e8 b5d6 e7d6 d5f7
1r2r1kb/2q1Bp1p/3R2B1/p7/5P2/1Pp4P/P1Q3R1/1K6 b - - h7g6 d6g6 f7g6 c2g6 h8g7 g6g7
6k1/2R2pb1/3p4/3PpNp1/1p2n3/1q4B1/5P2/K6R b - - e4c3 c7c8 g7f8 c8f8 g8f8 h1h8
1k6/1p6/p3QP2/6P1/1P2pP2/1KPrb3/P3q3/R1B5 w - - f6f7 d3c3 b3c3 e2d3 c3b2 e3d4
1R6/5p2/4pNpk/2b1P2p/5P2/5KP1/r6P/8 b - - g6g5 b8h8 h6g6 h8g8 g6f5 g8g5
3r2rk/p3pQ1p/1p1b1npB/2p5/4q3/7R/PPP2PP1/5RK1 b - - f6g4 f7h7 h8h7 h6f8 g4h6 h3h6
r5k1/1q2nppp/p3pb2/np5P/8/P2QBN2/1P3PP1/1B1R2K1 b - - g7g6 d3d8 a8d8 d1d8 g8g7 h5h6
6Q1/8/4pp1p/3pBkp1/Pq2n3/4P1P1/5P1P/6K1 w - - e5d4 b4e1 g1g2 e1f2 g2h3 f2f1
1rb3k1/p4ppB/2p2n2/3p4/5P1Q/1Pq4P/P1P3PK/4R3 b - - f6h7 e1e8 h7f8 e8f8 g8f8 h4d8
6k1/3qb1r1/4p1B1/1p1pP2Q/2bq1P2/6R1/6PK/8 b - - b5b4 g6f7 g8f8 h5h8 f8f7 g3g7
6k1/2p1bRp1/1rB3Kp/r3P3/pp6/6P1/PP5P/3R4 b - - e7f8 f7f8 g8f8 d1d8 f8e7 d8e8
8/2R2p1p/4k1p1/6P1/5P1P/r5K1/8/8 w - - g3g4 h7h5 g5h6 f7f5 g4g5 a3g3
8/p4kp1/8/6p1/6n1/3QK3/Pq4PP/R3R3 w - - e3f3 b2f2 f3g4 f2f4 g4h5 f4h4
r2q1r2/p1n2pk1/2p2Npp/1p2PR2/2pP4/P1R1Q3/1P4PP/6K1 b - - c7d5 e3h6 g7h6 c3h3 h6g7 h3h7
5Q2/8/1pq3pk/8/6p1/2P3P1/5K1P/8 b - - h6g5 h2h4 g4h3 f8f4 g5h5 f4h4
r2qk3/pp3p2/2n1N3/2bp4/6p1/2PB4/PP1N1PP1/R2QR1Kr w q - g1h1 d8h4 h1g1 h4f2 g1h2 f2h4
r1b3k1/pp4b1/2n1p3/3p2NR/3P1qp1/3Q2N1/PP3P2/1K6 b - - f4d4 h5h8 g7h8 d3h7 g8f8 h7f7
8/8/R1P5/1Pr2k2/5pp1/8/6P1/7K w - - b5b6 c5c1 h1h2 g4g3 h2h3 c1h1
4R3/5ppk/pq4bp/4B3/3p4/1P5P/n1PQ3K/8 b - - b6c6 e8h8 h7h8 d2h6 h8g8 h6g7
6k1/2Q2pp1/1P5p/P3r3/5q2/2P5/3n1PPP/R4RK1 w - - b6b7 d2f3 g2f3 e5g5 g1h1 f4f3
7k/1r3rp1/7p/1p1pPn1q/2pP4/2P4P/2B3QK/5RR1 b - - f5e3 g2g7 f7g7 f1f8 g7g8 g1g8
r4rk1/1p2bppp/pq1p4/4pP2/3n1Pn1/2NB4/PPPQ2PP/R1B2RK1 w - - c3d5 d4e2 g1h1 b6g1 f1g1 g4f2
5r2/k1q5/4pn2/pRp2P2/2PpQn1p/P2P1N1P/5P2/4R1K1 w - - e4e5 c7g7 f3g5 g7g5 g1f1 g5g2
4Q3/p1kn3p/2Nq4/1pp5/5N2/2P5/PPK5/5n2 w - - c6a7 d6d2 c2b3 d2d1 b3a3 d1a4
8/4P1pk/7p/8/6R1/3n3P/r3r1PB/5RK1 w - - f1f7 a2a1 f7f1 a1f1 g1f1 e2e1
r3k2r/ppp1npp1/2nb4/3p4/3P3p/3B1PNq/PPP2P1P/R1BQ2RK w kq - d3f1 h3h2 h1h2 h4g3 h2g2 h8h2
8/1b3kr1/p4nr1/1p6/8/2P1qP1Q/6PP/3RR2K b - - e3g5 h3e6 f7f8 d1d8 f6e8 e6e8
2r3rk/p3R1Qp/5p2/3p4/1p1B4/bP1P3P/2q2PP1/4R1K1 b - - g8g7 e7e8 c8e8 e1e8 g7g8 d4f6
6k1/4Rp1p/p2p2p1/3qb3/8/4B3/Pr3PPP/2Q3K1 b - - b2a2 e7e8 g8g7 e3h6 g7f6 c1g5
r1b3k1/ppp2rp1/3p2Np/2bQ4/5PP1/8/Pqp3KP/R1B1R3 b - - b2f6 e1e8 g8h7 e8h8 h7g6 d5h5
2r3k1/5p2/3Qb1p1/8/8/4Pp2/PBr2Pq1/K2R1R2 b - - c8a8 d6d8 a8d8 d1d8 g8h7 d8h8
2r4r/6b1/8/1b1pPQ1k/2p2P2/4P3/PP1B3q/2K5 b - - h5h4 d2e1 h2g3 f5g5 h4h3 g5g3
r6k/ppp3pp/5pq1/2b1p3/3n2b1/1B1P2N1/PPP2PPP/R1BQ1RK1 w - - f2f3 d4e2 g1h1 e2g3 h2g3 g6h5`.split('\n'),
  sacrifice: `7r/p4p2/1p1r1b1k/5R1p/1P3P2/4BK2/P4P2/6R1 b - - h5h4 f5f6 d6f6 e3d4 f6d6 d4h8
5rk1/3qp3/3p4/4b1pp/pB2Pn2/P3Q2P/5PP1/2R2RK1 w - - f2f3 e5d4 e3d4 f4e2 g1h2 e2d4
r7/pbbn1kpp/8/1pp5/8/2P1B1P1/PP3P1P/3R1RK1 b - - d7e5 f2f4 e5f3 f1f3 b7f3 d1d7
2r5/2p4p/bpRrNpkB/p2n4/3P4/P6P/1P3PP1/3R2K1 w - - e6f4 d5f4 c6d6 f4e2 g1h2 c7d6
3r1rk1/p1q2p2/1p2pRp1/2p3Pp/4Q2P/3P4/PPP5/1K3R2 b - - d8d7 f6g6 f7g6 e4g6 d7g7 g6e6 g7f7 g5g6
6k1/pp3p1p/6pb/5p2/1P1P4/P1R1rqP1/3QN2P/R5K1 w - - c3c2 e3e2 d2e2 h6e3
r6r/5kp1/2q1ppp1/R2n4/7P/2P1B1P1/1P2QP2/1K1R4 w - - e2b5 d5c3 b2c3 h8b8
1r2r2k/6b1/p2pp3/7q/2p1NP2/P3R3/1PPB2Q1/6K1 b - - g7d4 d2c3 d4c3 e3h3
4r1k1/pp2q2p/1b6/5p2/3p2p1/1P1Q1PP1/P2BrNKP/2R2N2 w - - f3g4 e7e4 g2g1 e2f2 d3e4 f2f1 c1f1 f5e4
6k1/p3bpp1/Pp2p1np/1Pp5/2P5/1N1KPN1P/5PP1/8 b - - f7f6 b3a5 b6a5 b5b6
2k4r/ppn5/2p2q2/4pbN1/7p/7P/PPP2Q1K/6RN b - - c7e6 g5e4 f6f8 f2f5 f8f5 e4d6 c8c7 d6f5
rnbq1rk1/pp5p/2pp1p1Q/8/3P4/2PB4/P1P2PPP/4RRK1 b - - f8f7 d3h7 f7h7 h6g6 h7g7 e1e8 d8e8 g6e8
4rk2/p4ppp/3Q4/3P4/3qp2N/1P4P1/P1r2P1P/4R1K1 b - - e8e7 d6e7 f8e7 h4f5 e7f8 f5d4
r2k2nr/pp2qBb1/3p3p/Q5p1/3n1B2/2N2R2/PPP3P1/R5K1 b - - b7b6 a5d5 d4f3 g2f3 a8c8 f4d6
1rr3k1/p4ppp/b3p3/3pP2P/3N4/6R1/PqP2PP1/R2Q2K1 b - - h7h6 d1g4 b2a1 g1h2
r4rk1/1bq1bppp/p2ppn2/2p1P3/N7/1P4Q1/PBP1BPPP/R4RK1 b - - f6e4 g3g7 g8g7 e5d6
8/1R6/3p1rkp/4p1p1/1P2P1QP/4PP2/4q1K1/8 w - - g2g3 f6f3 g4f3 g5h4 g3h4 e2f3
2rn1rk1/5pp1/3b1q1p/1p3P1Q/pP1pB2P/3P4/1BP2P2/2KR2R1 b - - d6b4 g1g7 g8g7 d1g1 g7h7 b2d4
r4rk1/1bB1qp2/2p2n1p/p1b1p1p1/Q7/P1NB4/1PP2PPP/R4RK1 w - - c7a5 a8a5 a4a5 f8a8 a5a8 b7a8
r5r1/ppk1qp1p/3p4/2pP4/3n1P2/8/PPP3PP/R1BQ1RK1 w - - c2c3 g8g2 g1g2 a8g8
r4rk1/pp2qpp1/2n1b3/1N1Bp1pQ/4R2P/2P5/P4PP1/3R2K1 b - - a8d8 h4g5 d8d5 d1d5 e6d5 e4h4
2r5/p2bkp2/1p2n3/1P2PpP1/q4P2/1NB4Q/1KR5/8 w - - h3f5 a4b3 b2b3 e6c5 b3a3 d7f5
1r3k2/p3ppbR/1qp3p1/4p3/2BnN1b1/1P2Q3/P1PB1P2/2K5 b - - d4f3 h7g7 b6e3 g7f7
2rr2k1/1p3p2/p4Qp1/3P2Pp/P3B2P/1P2R3/5PK1/2q5 b - - c1c7 e4g6 f7g6 e3e7 c7e7 f6e7
b4rk1/2q2pb1/6pp/4p3/Q1N2n2/2P4P/1P2BPPB/3R2K1 w - - e2f1 f4h3 g2h3 c7b7
r1bq2k1/ppp1p3/4prpR/4N3/8/8/P1P1KPP1/Q4B2 b - - d8f8 h6h8 g8h8 e5g6 h8g8 g6f8
r1b3k1/pp4pp/3Np3/2p1r3/2P2p2/P2Q1P2/1P5q/2KR2R1 b - - h2e2 g1g7 g8g7 d1g1 g7f8 d3h7 e2e3 c1c2
r2q2k1/ppp2ppp/2b5/4PP2/7r/P1PB1Q2/6P1/R1B1R1K1 w - - d3e4 h4h1 g1h1 d8h4 h1g1 h4e1
5k2/p1q2p2/1p2p2Q/7p/2P2R2/5P1K/3r4/8 b - - f8e8 h6h8 e8e7 f4f7 e7f7 h8h7 f7f6 h7c7
5r1k/ppqr2bp/6p1/4n1B1/4R2Q/1NP3P1/PP3P1P/R4K2 w - - b3d4 d7d4 e4d4 e5f3
2r1br1k/pp2q2p/5b1P/3p1B2/3p1P2/8/PPPQ2R1/2K3R1 b - - c8c4 g2g7 f6g7 h6g7 e7g7 g1g7
r2qk1r1/bpp2p2/3p1n2/pP4B1/P1B1P2P/2P5/5P2/R2Q1RK1 b q - f6e4 c4f7 e8f7 d1d5
2k5/pp3pp1/1qb1p2p/r3P3/1b3P1P/1PQ4N/P5P1/1K1R1B1R w - - c3d4 a5d5 d4b6 d5d1 b1c2 d1d2 c2c1 a7b6
rq3r1k/1p1R3B/5bQ1/5p2/p1P1p3/P6P/1P3PP1/6K1 b - - b8e8 g6h6 e8d7 h7f5 h8g8 f5d7
8/7k/p2p3b/1q1Pp3/1P2Pr1P/5R2/4K2R/1Q6 w - - b1d3 f4f3 d3b5 f3e3 e2f2 a6b5
r1b4Q/ppk2Np1/1q3n2/2bpn3/3p4/2PB4/PP3PPP/R3K2R w KQ - h8d8 c7b8 d8b6 e5d3
6k1/p1N2p1p/b1p2Pp1/2p1P3/8/1P2q1N1/PB1r1RPP/R5K1 w - - g3e4 d2b2 c7a6 e3e4 f2b2 e4d4 g1f1 d4b2
5rk1/4R1bp/1n2P1p1/5rN1/p3QP2/2q1B3/B5PP/5bK1 b - - b6c4 e7g7 c3g7 e6e7 f8e8 a2c4 f1c4 e4c4
r3kb1r/1p1b1pp1/pq3p1p/3p4/3P4/2N2N2/PPP1QPPP/R3K2R b KQkq - f8e7 e2e7 e8e7 c3d5 e7d6 d5b6
r3rnk1/ppq2pp1/3b1p2/2pP3N/6b1/2PB2P1/PPQ2PK1/R1B4R b - - c5c4 h5f6 g7f6 d3h7 f8h7 c2h7
8/6p1/8/pk1PKP2/3R4/1r6/8/8 b - - b5c5 d5d6 b3e3 e5f4 c5d4 d6d7
6k1/8/5B2/2p5/2r3P1/7P/p1b2K2/2R5 w - - g4g5 c4f4 f2e3 f4f6 g5f6 c2b1
r1r3k1/p2nqppp/2Qbp3/3n4/8/2N2B2/PP1P1PPP/R1B2RK1 w - - c3d5 d6h2 g1h2 e7h4 h2g1 c8c6 d5e7 h4e7
r3k2r/pp1b1p1p/2n1pp2/q2p4/1b1P4/1QN1P1N1/PP3PPP/R3KB1R w KQkq - g3h5 c6d4 e3d4 d7a4 b3a4 a5a4
8/5k2/3n2pp/3P1p2/Pp2p3/1P1p2P1/3K1PBP/8 w - - f2f3 d6c4 b3c4 b4b3
r3r2k/pb3qpp/6p1/2p1B3/2Pp3Q/8/P3RPPP/4R1K1 b - - f7c4 e5g7 h8g7 e2e7
1r2r1k1/2q2ppp/5n2/p1pbN3/2pP4/P1P3QP/2P1RPP1/4R1K1 b - - a5a4 e5g4 c7g3 g4f6 g7f6 e2e8 g8g7 f2g3
1n4kr/4b1pp/1q2b3/4Q2P/1n2N3/8/6P1/2R2R1K b - - b4d3 c1c8 e6c8 e5e7
6k1/1b3ppp/4p3/R7/1pBr4/1P6/P4PPP/6K1 w - - a5b5 d4d1 c4f1 d1f1 g1f1 b7a6
rn1q1rk1/1b2npbp/pp1p2p1/3Pp1B1/2B1N3/5N2/PPPQ1PPP/R4RK1 b - - f7f5 e4d6 d8d6 g5e7 d6e7 d5d6
2k3nr/pn1r4/Q2P4/7p/3P1B2/2P1Kp2/P1P3q1/1R2R3 b - - g8f6 a6c6 c8b8 b1b7 d7b7 d6d7
r2q1rk1/pbb2ppp/1p2p3/2p2n2/2B1NP2/2BP2P1/PPP2K1P/R2Q2R1 b - - d8d7 e4f6 g7f6 d1g4 f5g7 c3f6 d7d4 f6d4
2kr1r2/Bp4pp/2p1p3/4p3/4q3/2Qn1P1P/PP2N1P1/R4K1R w - - e2g3 f8f3 g2f3 e4f3 f1g1 f3g3
2qr4/1pp1kp2/7Q/p7/Pb1PBnr1/1P6/1B3PPP/R4RK1 w - - e4f3 g4g2 f3g2 c8g4 h6f4 g4f4
8/5p1p/K3p1p1/2k5/Pp2PP2/1P6/2B4n/8 b - - h2f3 a6b7 f3d4 a4a5 d4c2 a5a6 c2d4 a6a7
r1r3k1/5p1p/3pb1pP/pp2p3/3nP3/PnNB1P2/1P3BP1/1K1R3R w - - c3b5 c8c1 d1c1 b3d2
2rb1rk1/pp1b2pp/3p2q1/2pP4/2P1Pp2/5P2/P2BBRPP/R1Q4K w - - d2f4 f8f4 c1f4 d8g5 f4g3 g6f6
rnnqk2r/1ppb1pQ1/p3p3/3pP3/P2P4/2NB1p2/1PP2PPP/R3R1K1 b kq - h8f8 c3d5 e6d5 e5e6 d7e6 e1e6
r4rk1/5p1p/pq4pQ/3pR3/3P2bP/2N5/PP3P2/R5K1 b - - b6b2 c3d5 b2a1 g1h2 a1h1 h2h1
r1bqr1k1/pp3pp1/5n1p/3pb3/8/2PB2B1/PPQN1PPP/2KRR3 b - - d8c7 e1e5 e8e5 d2f3
4r1k1/p6p/5PpP/4n3/8/6q1/PPPQp3/1K2R1B1 w - - a2a3 g3e1 d2e1 e5f3 e1e2 e8e2
1r3r1k/1p2pq1P/p2p2pR/2pP2Bb/2P1PN2/6p1/PPKQ1b2/7R b - - b7b5 h1h5 g6h5 f4g6 f7g6 h6g6
1kr5/1p6/4Q2p/3p3N/p2P4/1qPK4/5PPP/7R w - - h1c1 c8c3 c1c3 b3d1 d3e3 d1e1 e3f3 e1e6
rn2k2r/pp2p1b1/2p2pP1/2Np2q1/8/1P1Q4/P1P2KP1/4RR2 b kq - h8h2 e1e7 e8e7 f1e1 e7f8 c5e6 f8g8 e6g5
r5k1/1Q1b1ppp/p7/5q2/8/4PnPP/PP3P2/2RR2K1 w - - g1g2 f5h3 g2f3 d7g4 f3f4 g7g5 f4e5 a8e8
8/8/8/2N5/8/p5Pk/n6P/6K1 w - - c5a4 a2c1 a4c3 c1e2 c3e2 a3a2
4r3/1p3rk1/p1pb3p/3p1pp1/3Pq3/1Q2PNP1/1P3PP1/2R1R1K1 b - - g7g6 f3e5 d6e5 f2f3 e5g3 f3e4
r5k1/pp4pp/6q1/3pPr2/2p5/5N2/PP1Q2K1/3R1R2 w - - g2f2 f5f3 f2f3 a8f8
1N3Q2/2k2p1r/1p2p2p/4q2b/1B6/5P2/3N3P/5K2 b - - e5h2 f8e7 c7b8 b4d6 h2d6 e7d6
5r2/5p1k/5p2/7p/2pN1n1q/P5R1/1P1Q1P2/6K1 b - - f4d3 g3g7 h7g7 d4f5 g7g8 f5h4
r4r2/1bq1bp1k/p6p/1ppp1R2/4P3/1P1P3Q/1PP1N1PP/5RK1 b - - e7d8 f5f6 d8f6 f1f6
1r3r1k/pBp3pp/2Qb2q1/8/4N3/2P3P1/PPK2n2/R3R3 b - - d6g3 c6g6 h7g6 e1h1 f2h1 a1h1
6k1/bpp2r1p/p1p5/2P1P2b/1PQ1Ppp1/5P1q/PB1N1P2/5RK1 w - - e5e6 g4f3 d2f3 h5f3 e6f7 g8f8 b2g7 f8g7
rnbqk2r/pp2bppp/3p1n2/1Np5/2B5/8/PPP1QPPP/RNB1R1K1 b kq - a7a6 e2e7 d8e7 b5c7 e8f8 e1e7 f8e7 c7a8
6k1/1p1r1rpp/2n1Q3/p7/4pB1q/2P5/PP5P/R5RK b - - d7e7 g1g7 g8g7 a1g1
k2r2r1/1p2bp2/3p3p/1N1Qp3/P3P3/2R5/1PP1qBP1/6K1 b - - d8c8 b5c7 a8b8 f2a7 b8a7 d5a5 e2a6 c7a6
r1b2r2/pp2b1kp/1q2p1pN/3pQ3/5R2/1P6/1P4PP/2B4K b - - e7f6 f4f6 f8f6 h6g4 b6d8 c1g5
r1b4r/pp3kpp/2n1ppq1/3n4/2N4Q/5N2/P3BPPP/3RK2R b K - h8d8 f3e5 f6e5 e2h5 g6h5 h4h5
4rrk1/1pqnbppp/p1p2n2/4p1B1/7R/2NB1Q1P/PP3PP1/3R2K1 b - - b7b5 d3h7 f6h7 f3h5 f7f6 h5h7
r2k3r/5Q1p/p2pb1p1/2p1b2n/N3P2q/P2P4/2PB1P1P/1R2R1K1 w - - f7e6 h4h2 g1f1 h5g3 f2g3 h8f8
r2qb2r/1pp1n1k1/p2bR1np/6p1/3N4/2P3B1/PP2QPPP/RN4K1 b - - d6g3 e6e7 d8e7 d4f5 g7h7 f5e7
r6r/ppp3k1/2npqn1p/2b3p1/4PP2/2NP2B1/PPP3PP/R2Q1R1K b - - e6g4 e4e5 g4d1 e5f6
2rk3r/1p3p1p/p2pbN2/4N3/4P3/3QP3/qPP3PP/2KR4 b - - d8e7 d3d6 e7f6 e5d7
2k3r1/p1p2prp/2p5/2q5/2p5/2Q3Pb/PPPN1P1P/R3R1K1 w - - c3c4 g7g3 h2g3 g8g3 g1h1 c5f2 e1e8 c8d7
1b4rk/p5pp/1p2n3/2p1Pp1q/5P1R/2P1BNQ1/1P6/7K b - - h5f7 h4h7 h8h7 g3h3 h7g6 f3h4
r6k/p4Rpp/8/8/4Q3/8/q1r3PP/5R1K b - - a8g8 f7g7 g8g7 f1f8 a2g8 f8g8 g7g8 e4c2
r1r3k1/2qbbp1p/2nppp1Q/8/4P1PP/1pPB1N2/1P3P2/1NKR3R b - - c6b4 f3g5 f6g5 h4g5
k1b1r2r/pp5Q/1qn1pb2/3p4/2pP1B2/P1P2NPB/1P3PK1/1R2R3 w - - h7c7 e6e5 c7b6 c8h3
r3kb1r/1b1p1pp1/p1N1pq1p/8/Pp2n3/1B2B3/NP3PPP/2RQ1RK1 b kq - b7c6 c1c6 d7c6 d1c2
2r2rk1/ppnqppbp/5np1/3P4/P1Q1PB2/2N2N2/2P2PPP/3R1RK1 b - - c7d5 c3d5 c8c4 d5f6 e7f6 d1d7
r4rk1/2p2p1p/p2p1p2/1p6/3nq3/1B1QNb1P/PPP2PP1/R3K2R b KQ - f3g2 h1g1 d4f3 e1e2 f3g1 a1g1 e4f3 e2e1
5rk1/p2Q1p1p/2p3p1/1p2P2n/4Nq1b/7P/PPP3P1/3R2BK w - - d7g4 f4e4 g4e4 h5g3 h1h2 g3e4
r4rk1/ppp1npp1/3pb2p/5q2/3P3P/P1P1BN2/2BQ1PP1/R5K1 b - - f5f6 e3g5 h6g5 h4g5 f6f3 g2f3
1r6/pbppkpq1/1p1b1p1p/5P2/3Q3B/7N/PP1K2PP/5R2 b - - b8e8 h4f6 g7f6 f1e1
r4rk1/ppq1bpp1/4nn1p/3p1Q2/7B/2NB3P/PP3PP1/3R1RK1 b - - c7f4 c3d5 f4f5 d5e7
1k6/1p3p2/p3p3/3pP1P1/3P1P2/2n3B1/PK6/8 b - - c3e2 f4f5 e2g3 g5g6 f7g6 f5f6 g3f5 f6f7
6rk/2r2p1p/3N2q1/4PR2/1P1P4/2p5/5QPP/6K1 w - - d6f7 c7f7 f5f7 g6b1 f2f1 c3c2
8/1p3p1p/pPk1p1p1/P1B1Pn2/1P1p4/5P2/4KP1P/8 b - - c6d5 b4b5 a6b5 a5a6 b7a6 b6b7
2r3nr/p5pp/b3kp2/3p4/4p3/BP3P2/P1PN2PP/2KR3R b - - f6f5 f3e4 f5e4 d2e4 d5e4 d1d6 e6f7 d6a6
r5k1/5q1p/pbb3pB/1p6/1Qp1p3/8/P2R1PPP/3R2K1 w - - d2d6 f7f2 g1h1 e4e3 d6c6 e3e2
8/8/8/P4p2/1pK3kp/2b1B3/7P/8 b - - f5f4 e3f4 g4f4 a5a6
1q2k2r/1p1n1ppp/8/p2p4/3np3/P1N5/1PP1QPPP/R4RK1 w k - e2d2 d4f3 g2f3 d7e5 d2e3 e5f3 e3f3 e4f3
r2r2k1/3qbpp1/ppn2n1p/3p4/1P1N4/P3PN2/1B3PPP/2RQK2R b K - a8c8 c1c6 c8c6 f3e5 c6c7 e5d7
r1r3k1/p2R2bp/bpn1p1p1/1q3pN1/5Q2/1NP1B3/PP3PPP/2K4R b - - c6e5 d7g7 g8g7 e3d4
2r5/6pk/5p1p/4p3/PR1p2R1/3P3P/Q4qPK/2r5 b - - c8c2 g4g7 h7g7 b4b7 c2c7 b7c7 c1c7 a2f2
5rk1/5q2/p1p4p/2r2pp1/4b3/4R1QP/P2B1RPK/8 b - - f7g6 e3e4 f5e4 f2f8 g8f8 d2b4
r1b2k2/p2pbP2/1pn3pr/1P5p/2B5/P1B3N1/2P3PP/1K2R3 b - - c6d8 e1e7 f8e7 c3b4 d7d6 b4d6
5rk1/3q1rpp/R7/4p3/1P2Pn2/2PpQ2P/3B1PPK/3R4 w - - d2e1 f4g2 h2g2 f7f3 e3f3 f8f3
4k3/1pp4p/3p2pP/6P1/5P2/pP6/P1PK4/8 b - - e8e7 f4f5 g6f5 g5g6 h7g6 h6h7
rn2r1k1/pp2npb1/2p1q2p/3pP3/3P1R1p/N1P4P/PP1BQ1P1/5RK1 b - - e8f8 f4f6 g7f6 f1f6 b8d7 f6e6
7k/p5p1/4b2p/4p2P/P2nN3/1P1QN3/5PPK/4q3 w - - d3a6 d4e2 a6e6 e1g1 h2h3 e2f4 h3g3 f4e6
Q5k1/1p4b1/7p/2pqp1pP/4Nr2/1P1B4/8/4K2R b K - g7f8 e4f6 f4f6 d3c4 d5c4 b3c4
7r/4k3/p1p1qbQ1/Pp2p2n/1P2P3/1R4PP/2P2PK1/5R2 w - - f1d1 h5f4 g3f4 h8g8
r1b2r2/1p1p2bk/p1n2qpp/8/4NP2/1B4P1/PP2Q1P1/2RR2K1 b - - f6e7 c1c6 d7c6 e4g5 e7g5 f4g5
1r6/3k1npN/p2p2q1/1b1Q2P1/4P2p/5P2/P1P2K1P/1R6 b - - b5c6 b1b8 c6d5 h7f8 d7c7 f8g6 c7b8 e4d5
1k2rr2/1pp4R/p7/3P1n2/PPP5/N7/3Qn1PP/5R1K w - - a4a5 f5g3 h2g3 e2g3 h1h2 g3f1 h2g1 f1d2
r1b1k2r/ppp2ppp/2p4n/8/2B5/4qN2/P1P3PP/R2Q1R1K b kq - h6g4 c4f7 e8f7 f3e5 f7e8 e5g4
2kr3r/ppq2ppp/8/2b5/5nn1/2NP1N2/PPP2PPP/R1BQ1RK1 w - - h2h3 f4h3 g2h3 c7g3 g1h1 g3h3
8/4k3/4brRp/p4P1P/1ppKB3/8/P1P5/8 b - - e6f7 d4e5 f7g6 h5g6
4r2k/6p1/5n1p/q1P4P/3Q2b1/3B4/2PK4/1R4R1 w - - d4c3 e8e2 d3e2 f6e4 d2e3 a5c3
4r1k1/1pR3pp/4p3/3pQ3/8/1q4P1/r5PP/4R1K1 b - - b3b2 c7g7 g8h8 g7e7 b2e5 e7e8 h8g7 e1e5
r6r/3Qbkpp/p1p2n2/4p1B1/4P3/2N5/PqP3PP/R4R1K b - - b2c3 g5f6 g7f6 f1f6 f7f6 a1f1
r3kb1r/ppp1pppp/2n5/4q3/6P1/3P1B1P/PPP2P2/R1BQK1R1 w Qkq - d1e2 c6d4 e2e5 d4f3 e1e2 f3e5
rnb1k2r/pp1ppp1p/6p1/q1P5/2N5/2n1BN2/PbP2PPP/1R1QKB1R b Kkq - a5c7 d1d4 c3b1 d4b2
2r2r2/5pk1/p4qp1/3B1b1p/5Q1P/2P5/PP4R1/2K3R1 w - - g2g5 c8c3 b2c3 f6c3 c1d1 c3c2 d1e1 f8e8
2r3k1/p2q3p/1p2bp2/3pn3/3Q4/2B2P2/PP3K1P/6R1 b - - g8h8 d4e5 f6e5 c3e5 d7g7 g1g7
r3k2r/pp2q1p1/8/2pp1b1p/2P1pPnP/P2B2Q1/1P1B2P1/2K1RR2 b kq - d5c4 d3e4 f5e4 e1e4 e7e4 f1e1 e4e1 g3e1
6k1/1p1b2p1/3Pp2p/2p2r2/2P3pP/1P2KP2/6B1/7R b - - d7c6 f3g4 c6g2 g4f5 g2h1 d6d7
r6r/p1pk1p1p/3bpq2/5p2/2PR4/4BQ2/PP4PP/2K4R b - - d7e7 d4d6 c7d6 f3b7 e7f8 b7a8
2r1k2r/1bq2ppp/p1pbpn2/1p6/4P3/PQN1BB1P/1PP2PP1/3R1RK1 b k - c6c5 d1d6 c7d6 e4e5
2r2k2/pp1r1pp1/2q3n1/4PPNQ/3p3P/1P6/P7/R5RK w - - g1g2 c6g2 h1g2 g6f4 g2f3 f4h5
r1b2rk1/pp4pp/6q1/3pB3/1b5P/5PK1/PP2N3/R2Q1B1R w - - g3f2 f8f3 f2f3 c8g4 f3f2 a8f8
r1r3k1/pp2bppp/4pq2/3pNb2/3Pn3/P3P2P/1PPNBPP1/R2QK2R w KQ - c2c3 e4f2 e1f2 f5c2 d2f3 c2d1
8/pp2q1kp/2b1p1p1/4P3/P3pP2/1P5R/r5P1/3Q1R1K w - - h3g3 e7h4 g3h3 h4h3 g2h3 e4e3 h1g1 a2g2
r4rk1/p1q1npb1/3N1n1p/4B1p1/4P3/1PP2Q2/P5PP/3R1RK1 b - - c7c5 e5d4 c5d6 e4e5 d6c7 e5f6
r1b3k1/pp2R1bp/3q1np1/2p5/2P2r2/3B1N2/PP1Q1PPP/4R1K1 b - - c8f5 d3f5 d6d2 f5e6 g8h8 f3d2
2r2r2/ppN2pk1/4b2p/6p1/1P1R4/q3P1P1/2Q2PP1/4K2R b K - e6b3 c2c3 c8c7 d4c4`.split('\n'),
  quietMove: `8/1p6/2p2k2/p4pp1/P2K4/8/1P4B1/8 w - - b2b4 a5b4 g2c6 b7c6 a4a5 g5g4 a5a6 g4g3
4r1k1/1pp3pp/p3Pr2/3P1p2/5Qbq/2NB4/PPP5/4RRK1 w - - e6e7 f6g6 e1e6 g4f3 e6g6 h4f4
2r5/p5p1/kp1p1p1p/1P2pP2/2P1P3/2RK4/6PP/8 b - - a6a5 c3b3 a7a6 d3c3 c8c4 c3c4
8/8/2p1k1p1/8/p2P1BP1/b1PK4/8/8 b - - a3d6 f4d6 e6d6 c3c4 d6c7 d3c3
r7/P7/1Pp5/N6k/4P1Rp/3p3n/5K2/8 w - - f2f3 d3d2 f3e2 a8d8 g4g1 h3g1
1k1q4/p4p2/1p2p3/4P3/5P2/8/PP2n3/1KB4Q w - - h1e1 d8d3 b1a1 e2d4 e1c3 d4c2 c3c2 d3c2
8/8/2p2p2/p4P1p/Pk5P/4K1P1/8/8 w - - e3d3 c6c5 d3e2 c5c4 g3g4 h5g4
8/pp3k2/8/4Q3/6PP/1P6/2q2P1K/8 w - - e5f5 c2f5 g4f5 a7a5 h2g1 b7b5
2r3k1/3q2bp/2P2p1n/4p1p1/1p2b3/5N2/P3BPPP/RNR3K1 w - - c6d7 c8c1 e2f1 h6f7 b1d2 c1a1
1r4k1/5pp1/2R2n1p/2BPp1q1/8/5P2/1r4PP/Q5RK w - - d5d6 f6h5 c5f2 b2f2
r1r3k1/3p4/2p1p1PB/q3pn1Q/2pP3P/2b5/P4P2/5RK1 b - - d7d6 h6g5 c8c7 g5f6 c7g7 f6g7 f5g7 h5h7
8/3k2p1/1r3p1p/4p3/1PR1P1P1/6KP/8/8 w - - h3h4 b6c6 c4c6 d7c6 g4g5 h6h5 g5f6 g7f6
8/1p6/1P5R/3Kp1p1/2r2b2/2k5/1R6/8 w - - b2c2 c3c2 d5c4 e5e4 h6h7 e4e3
1r4k1/R4ppp/4p3/8/2p5/1p4P1/4KPBP/8 w - - a7c7 f7f5 c7b7 b8b7 g2b7 b3b2
r3k3/p3npp1/1p1Qp3/6q1/2p3P1/2P5/PKB5/1R6 b q - g5g4 b1h1 f7f6 h1h8 e8f7 h8a8
r2qk3/p1pppp1p/8/1p1b4/7Q/P1PP3P/4BK2/R7 b q - d5e6 a1g1 d7d6 g1g8 e8d7 g8d8
2r5/8/p7/3R2pk/1P3pp1/8/PP3PKP/8 w - - a2a4 f4f3 g2g3 c8c1 h2h3 c1g1 g3h2 g1g2
8/8/7p/4kbp1/8/3BK2P/8/8 w - - d3f5 e5f5 e3f3 h6h5 f3e3 f5e5
8/6p1/1p5p/p7/P2k1P1P/1K4P1/8/8 w - - f4f5 h6h5 f5f6 g7f6 g3g4 h5g4
8/5p1p/p5p1/P2k4/3Pp3/4KP1P/6P1/8 b - - f7f5 f3e4 f5e4 h3h4 h7h6 g2g4
1r6/R7/2R3p1/5p2/6kP/6P1/PP1r1P2/6K1 w - - c6g6 g4h3 g1f1 b8e8 g6d6 d2d6
6k1/8/p1p2p2/1p2p1p1/4PP2/P5P1/1Pn1NK2/8 b - - c2d4 e2d4 e5d4 b2b4 g8f8 f2e2 f8e7 e2d3
2kr3r/1pp3p1/1pn2pnp/1Q1Bp3/4P3/4B2q/PPP2P1N/R2R2K1 w - - b5b3 d8d5 b3d5 g6h4 d5d7 h3d7 d1d7 c8d7
1k6/1p3B2/p1p4P/4p3/2Q1P3/P7/KPnrq2P/R7 b - - c2a1 c4e2 d2e2 h2h4 e2e4 h4h5
5rk1/p4p1p/1p2p1pQ/3bP3/P7/4B2P/2p2RPK/3q4 b - - f8c8 f2f7 g8f7 h6h7 f7e8 e3g5 d1h1 h2h1
6k1/8/6pp/6rP/2R1K1P1/2p5/2P5/8 w - - h5g6 g5g4 e4d5 g4c4 d5c4 h6h5 c4d4 g8g7
8/2p4p/pp1p2p1/3Pk3/PPP3P1/4K2P/8/8 w - - a4a5 b6a5 b4a5 g6g5 e3d3 e5f4
4r1k1/p2b1p2/6pp/Q2p4/3P1q1N/2P5/PP3PPb/1R3R1K w - - a5d5 f4h4 d5d7 e8e6 d7d8 h4d8
8/8/3k1p1p/p3pP2/2p1P1PP/P2p4/1P1K4/8 b - - d6e7 a3a4 h6h5 g4h5
4Q3/2q3pk/3bp2p/4np2/4B3/4B2P/1P3PP1/6K1 w - - e4b1 c7a5 b1f5 e6f5
1R6/1p3p1k/p3bPpp/1p6/7P/8/Pr4P1/5R1K b - - b2a2 f1d1 a2a1 d1a1
6k1/5p1p/4p1pP/4P1P1/4B3/p7/1r1n4/2R4K b - - g8f8 c1c8 f8e7 e4c6 b2b1 h1g2
8/7p/8/8/5kpP/K4P2/6P1/8 w - - f3g4 f4g4 g2g3 h7h5 a3b3 g4g3 b3c2 g3h4
q4rk1/1b1Q1ppp/1b6/4B3/P7/1P4P1/4PP1P/2R2RK1 w - - d7b5 b7h1 c1c6 a8c6 b5c6 h1c6
8/8/6p1/8/1Bp2k2/7p/5K2/8 w - - f2g1 g6g5 b4d2 f4f5
3q3k/1Q4p1/3P1bB1/pNp5/2P3b1/6P1/P6P/7K w - - b7c7 d8a8 h1g1 g4h3 c7b8 a8b8
k1r1r3/1pP5/p3q3/PpQp2pp/3Pb3/5pPP/1B3P1K/2R1R3 b - - e8e7 b2a3 c8c7 c5c7 e7c7 c1c7
8/1pr2p1k/2b2p2/p2n4/2R3R1/P6P/5PP1/7K b - - c7e7 g4g3 d5f4 c4f4
2r2r1k/p4pR1/1p5p/2p1pq2/5P2/2Q5/PPP5/1K4R1 b - - f8g8 c3g3 f5g6 g7g6
8/7p/3Kpkp1/p7/P4PP1/7P/8/8 b - - h7h6 h3h4 g6g5 f4g5 h6g5 h4h5
r4rk1/5p2/3q2p1/p1pp2P1/2np2P1/5Q2/PPP2PK1/R6R b - - d6e6 f3h3 e6e4 g2g1
8/5p2/1p2k2p/3p3P/1P1K1P2/8/2P5/8 b - - e6d6 f4f5 b6b5 f5f6 d6e6 d4c5
8/p1p3p1/1p4p1/5kPp/5P1P/2P2K2/PP6/8 b - - c7c5 c3c4 a7a6 a2a4 f5e6 f3e4
r1b2rk1/p4p1p/2p1p1pQ/q2pP3/5P2/P1PB1R2/2P3PP/R5K1 b - - a5c3 f3h3 c3d4 g1f1 d4f4 h6f4
3r2k1/1q3p1p/pp2p1pQ/4R3/r2P4/2P3RP/5PP1/6K1 b - - a4c4 e5h5 b7c7 h6h7 g8f8 g3g6
2k5/ppp5/4R3/5p2/6p1/1P1B1bq1/P1P5/2K2R2 b - - g3g2 d3f5 c8d8 f1e1 c7c6 e6e7
r3r1k1/3q1pb1/3p3p/p1pP3p/1p2NP2/3Q1P2/PPPB4/2K3R1 b - - d7e7 f4f5 g8h8 g1g7 h8g7 f5f6 e7f6 e4f6
8/5ppp/4p3/p2kP3/Pp3PPP/1P1K4/8/8 b - - h7h6 h4h5 g7g6 g4g5 h6g5 h5h6
1r3rk1/3q1p1p/5Bp1/3pN3/8/1b4Q1/1P3PPP/2R3K1 b - - d7f5 e5g4 f5g4 g3g4
8/5p2/4p3/1K2P1Bp/p2pkP1P/P7/8/8 w - - f4f5 e6f5 b5c4 f5f4 g5f4 e4f4
8/2Pb1kp1/6P1/5P1p/3B1K1P/8/8/4b3 b - - f7e8 d4g7 e1a5 g7e5 a5d2 f4e4
5bk1/4pn1p/2R1Q1p1/3Ppp2/Pq2P3/1P5P/5PP1/6K1 w - - c6b6 b4e1 g1h2 f8h6 e6c8 g8g7
8/3k4/7p/1KP1p3/1P4p1/3r1p2/P4RPP/8 w - - a2a4 e5e4 g2f3 e4e3
8/8/p1k2pp1/P1P1p3/2K2PP1/8/8/8 w - - f4f5 g6g5 c4b4 c6d5 c5c6 d5c6 b4c4 c6d6
2r5/8/3PN3/p3kP2/PpP5/1Pn4P/2B1p3/4K3 w - - d6d7 c8g8 e1f2 g8g1
8/8/1p6/pP6/N3k2P/6K1/3p4/8 w - - g3f2 e4d3 a4b2 d3c2 f2e3 a5a4 h4h5 a4a3
6k1/5qp1/7p/8/8/1KQ5/1P3P2/8 w - - c3c4 h6h5 b3c3 f7c4 c3c4 h5h4
8/2p3p1/8/p1p3p1/2k5/2P3P1/P1PK1P1P/8 w - - f2f4 g5g4 f4f5 a5a4 a2a3 c7c6 d2e3 c4c3
r6k/p1R3p1/1n5p/4p3/6N1/7P/P5QK/4q3 b - - a8f8 g4f6 e1f2 g2f2
4r1k1/1pp2ppp/2n5/p1b1p3/P3P3/2P2q2/1PBQ1P1P/R4RK1 w - - d2d7 e8e6 d7c8 c5f8 c8e6 f7e6
8/1p6/p2kP2p/6p1/P1p3P1/2P2P1P/1K6/8 w - - b2a3 a6a5 a3b2 d6e6 f3f4 g5f4
8/2r2kpp/1K6/2p1p3/2Ppp3/6P1/P3R2P/8 b - - f7e6 b6c7 e4e3 a2a4 e5e4 a4a5 d4d3 e2e3
8/8/p2k2pp/2p2p2/P1K2P1P/2P5/6P1/8 w - - a4a5 d6c6 g2g3 h6h5 c4d3 c6b5
8/2r2p1k/5R1P/6PK/8/p7/8/8 w - - f6f3 c7a7 f3f1 a3a2 f1a1 a7a4
8/8/pp1k1p2/3p2pp/PP1K4/3P1PPP/8/8 w - - b4b5 a6b5 a4b5 f6f5 d4c3 d6c5
6k1/6p1/1p2n2p/4NK2/1r5P/8/3R4/8 b - - e6c5 d2d8 g8h7 e5g6 b4f4 g6f4
r4bnr/p2k2p1/1p2b1B1/3pP3/6p1/1Rq1B3/P1P1Q1PP/5RK1 b - - c3c6 g6d3 d7c7 d3b5
8/8/4pp2/6kp/3P4/4K1P1/5P2/8 w - - f2f3 f6f5 e3d3 f5f4 g3g4 h5g4
r1bq1r2/pp2bp1k/3p1npp/2p5/4P3/2NB2Q1/PPP2PPP/R1B1R1K1 w - - g3h4 f6h5 h4h5 g6h5
7r/5pk1/8/2bBp3/1p1qP1P1/3P1P2/4Q1K1/7R w - - h1h8 d4g1 g2h3 c5f2 e2f2 g1f2
8/p1p2p2/1p5p/1Pk1Pp2/5P2/2PK2P1/6P1/8 w - - c3c4 h6h5 d3c3 c7c6 c3d3 c6b5
4b1k1/8/5P1K/7P/6P1/8/8/8 b - - g8h8 g4g5 e8f7 g5g6 f7e8 h6g5
r4r2/3nppkp/3p2p1/1NpP4/pq2PP2/PP1Q1R2/6PP/5R1K b - - b4b3 d3e2 c5c4 f3b3
3r1r1k/6pp/2pb1q2/2B5/8/P4pP1/1PQ2P1P/1R2R1K1 w - - c5e3 f6e6 g1h1 e6h3 e1g1 f8f5 c2f5 h3f5
8/8/p3B3/1p6/4bk2/8/PP5K/8 w - - e6c8 a6a5 h2g1 f4e3 g1f1 e3d2
r2r3k/pq1bNppp/3Q3n/2p3N1/8/8/PPP2PPP/3R1RK1 w - - d1d2 d7e8 d6d8 a8d8 d2d8 b7e7
4r3/2pk4/R1ppn3/7p/7P/2P2Pp1/PP2QqP1/4R2K w - - a6a5 e6g7 e2f2 g3f2 e1f1 e8e1 g2g4 e1f1
4Q3/k1p4R/1b6/4pp2/2qr4/1R3P2/KPP5/8 w - - c2c3 d4d5 h7d7 d5a5 a2b1 c4b3
8/p7/2nk2p1/3p2P1/8/3NK3/PP6/8 b - - c6e5 d3e5 d6e5 b2b4 d5d4 e3d3
8/5pp1/6p1/1p3PP1/7P/1k6/8/1K6 b - - g6f5 h4h5 f5f4 b1c1
8/p2PB3/1pn1p3/4Pkp1/P4p2/4pP2/1P4K1/8 b - - f5e5 b2b4 e5f5 b4b5
2r5/p1Pn1kb1/1p1B4/7q/2PP2p1/3Q1pP1/PP3P2/2RR2K1 w - - d1e1 c8h8 d3f5 h5f5
2b1k3/5pp1/p3p3/8/1r1K2P1/2NBQqP1/PPP4r/1R2R3 w - - d4c5 f3b7 c3b5 b4b5 d3b5 b7b5 c5d4 h2c2
5b2/5pk1/1B2p1p1/4P1Pp/1pP2P1P/1PrR2K1/8/8 w - - d3c3 b4c3 b6e3 f8a3 c4c5 g7f8
3r2k1/1p1q3p/6p1/4Qp2/2P5/1P2P2P/P2p1PP1/5RK1 w - - e5d5 d7d5 c4d5 d8c8 f1d1 c8c1 g1f1 c1d1
r2q4/ppp1br1k/3ppnn1/6B1/4PP2/2N2R1P/PPP3P1/R2Q2K1 b - - f6g8 f3g3 g8h6 d1h5 e7g5 f4g5
8/8/4pk2/4q2p/2pQPp2/1pPn1K2/1P3P1P/1R6 w - - d4c4 e5g5 f3e2 d3e5 c4c5 f4f3
6k1/1b3pp1/p2Q1q1p/1p1ppN2/2r1P3/P4P1P/1P4P1/3R2K1 b - - d5e4 f5e7 g8h7 d6d8 c4c8 e7c8
2k4r/pp3q2/6p1/8/3P2P1/2P1pP1p/PP2Q1P1/RN3RK1 w - - g1h2 h3g2 h2g2 f7h7 e2c4 c8b8
8/8/2n2kp1/2PK4/5P2/1P6/8/8 b - - c6b4 d5d6 f6f5 c5c6 b4a6 b3b4 a6b4 c6c7
1r2k3/1p2ppbp/pB2b1p1/8/2P2P2/1P3B2/P5PP/3R2K1 w - - f3b7 e6d7 b7d5 b8b6
2r3k1/p4ppp/4p3/2Pp4/1P6/3Q4/q4PPP/1R4K1 b - - a7a5 b4b5 c8c5 b5b6 c5c8 b6b7 c8b8 b1c1
6k1/p1pr1p1p/2p1p1p1/N1B1b3/2P3Pq/5Q1P/Pr6/R4RK1 w - - a5c6 e5h2 g1h1 h2g3 c6e7 d7e7
r4rk1/8/2pp4/p3n1b1/2P1QBqp/1P3PP1/P5K1/4R2R b - - e5f3 e4g6 g8h8 e1e7 g4g3 f4g3
8/3k4/3Pp1K1/8/6P1/8/3p3R/3r4 w - - g4g5 e6e5 h2f2 e5e4
8/4k3/2p3P1/p1p5/3bK3/1P6/P1p5/5R2 w - - e4f5 d4b2 g6g7 e7f7 f1g1 f7g8
8/5k1p/pp1p4/2pP1K2/P1P4P/8/8/8 b - - b6b5 c4b5 a6b5 a4a5 b5b4 f5e4
8/8/6p1/4K1Pp/5Pk1/8/8/8 w - - e5e4 h5h4 e4e5 h4h3 f4f5 h3h2
8/8/8/p1p3K1/1p5P/1P6/1PPk4/8 b - - d2c2 h4h5 c5c4 b3c4 c2b2 h5h6
8/6p1/8/7p/6pr/R3k3/P5K1/8 b - - e3d2 a3g3 h4h3 a2a4 h5h4 g3h3
1k5r/npr2ppp/2p1p3/2PqN3/PQ1P4/4B3/5PP1/1R4K1 b - - f7f6 e3f4 f6e5 f4e5 d5e5 d4e5
r2q1rk1/ppp1bppp/1n1p4/8/1nPPQ3/2N2N2/P4PPP/R1B2RK1 b - - b6c4 d4d5 c4e5 e4b4 e5f3 g2f3
r4rk1/pp2bp2/4pn1Q/q2p2N1/3n3P/2N3P1/PPP2P2/2KR3R b - - a8c8 d1d4 c8c3 d4g4 c3c2 c1c2
8/5K2/8/5pp1/2R3n1/5k2/8/8 w - - c4a4 g4e3 f7f6 g5g4 f6e5 g4g3
8/2R4p/p5pk/1p3p2/3P1P1B/1P2p3/q4PKP/8 b - - h6h5 c7h7 h5g4 h4g3 a2f2 g3f2
r1bk3r/p1bp1p1p/2pq1p2/8/Q7/2P2R2/PBK2PPP/4R3 b - - a7a5 c3c4 c8a6 b2f6 d8c8 f6h8
8/8/6p1/1p1pk2p/8/P2K2P1/5P1P/8 b - - d5d4 f2f4 e5d5 h2h3 d5c5 g3g4
r2q1rk1/p4ppp/1p2p1n1/n1p1P2Q/3P1P2/P1PB1R2/6P1/R1B3K1 b - - c5d4 f3h3 h7h6 f4f5
7k/1R6/2r3B1/4p2P/3b2K1/6P1/1p6/8 w - - g4f5 d4b6 b7b8 h8g7
rnb2r2/pp3pk1/3p2p1/q2Np3/4n3/2P2N2/PP2BPP1/R2QK2R b KQ - c8e6 d1c1 e6d5 c1h6 g7f6 h6f8
r4b1r/p2kpppp/bp1p4/q2P4/8/1QP2N2/P2B1PPP/R3K2R b KQ - a8c8 c3c4 a6c4 f3e5 d6e5 b3h3 e7e6 d2a5
6R1/8/2p1Np1k/7p/8/4n1PP/3r4/6K1 b - - c6c5 e6f8 d2g2 g1h1 g2g3 g8g3
1k1r3r/ppp2p1p/5pp1/P2bb3/1PnNP3/6P1/3Q1PBP/2R3K1 w - - d2d1 d5e6 d4c6 b7c6
8/6p1/2k3p1/5pK1/4p3/4P2P/6P1/8 b - - c6d7 g2g3 d7e7 g5g6 f5f4 g3f4
8/2r5/7p/pKP3p1/P3k1P1/3R1p1P/2P5/8 w - - d3d8 c7f7 d8e8 e4f4
8/4kp2/4Pp2/p1p4N/np2P3/1P3PP1/5K2/8 b - - c5c4 b3a4 b4b3 h5f4 b3b2 f4d5 e7e6 d5c3
8/8/2p5/pp1p1k2/8/1P4KP/P2P1P2/8 w - - g3h4 c6c5 h4g3 c5c4 b3c4 d5c4
6k1/B4pp1/1P5p/p1q5/P1b5/8/6PP/2Q4K b - - c5d4 c1b1 c4b3 b6b7 d4a7 b1b3
5k2/1p2Npp1/8/4N3/r2Pn3/2PQ3P/1P4PK/4q3 w - - e7f5 a4a1 d3e4 e1e4 e5d7 f8g8
5k2/2q3pp/4Qp2/5P2/2r1p3/7P/6P1/4R2K b - - c7g3 e1a1 g3b8 e6c4
2k3rr/pp1b1p2/4p3/2pp3p/2PP4/5Nq1/PP2Q1B1/R3R1K1 w - - c4d5 h5h4 e2f2 h4h3 f2g3 g8g3
8/5N1K/6P1/5n1p/5k2/8/8/8 w - - f7h6 f5e7 g6g7 h5h4 h6g8 e7f5 g8f6 f5g7
6k1/7p/4N1pq/1pKpP3/r1b5/4R3/3Q3P/8 b - - d5d4 e3f3 a4a8 d2h6
8/2p5/Kpk5/8/4P3/2P5/8/8 b - - c6c5 a6b7 c5d6 c3c4 d6e5 b7c7
8/8/8/6K1/7P/8/4n3/6k1 b - - e2d4 g5f6 d4b3 h4h5 b3c5 h5h6
1k1r3r/pp6/4b3/3p1pq1/7p/1BP4P/PP1R2P1/R2Q3K w - - b3d5 h8g8 d1f3 g5d2
R7/8/1k2R3/1p6/p7/q1PK4/8/8 b - - b6c7 a8a7 c7b8 a7f7 a3c5 e6e8
8/8/2pBP1k1/1pPp1b2/pP1PpK2/P3P3/8/8 b - - f5e6 f4e5 g6f7 d6f8 e6g4 e5d6
1kbr4/2p5/1pP1qb1p/1P2p1p1/8/4Q1B1/r4PPP/R1R3K1 b - - a2d2 e3a3 e6a2 a3a2 d2a2 a1a2
4B3/2R2pk1/4p1p1/6P1/P3NK2/r4r2/8/8 w - - f4g4 e6e5 c7f7 f3f7 e8f7 g7f7
2r3k1/5ppp/2b5/1pQNP3/1P6/5qP1/5P1P/3R2K1 w - - d1d2 c8a8 c5c1 c6d5 d2d5 f3d5
5r2/6bk/p5pp/1p2p1r1/3p1P1q/1Q5P/PP2B1P1/2R2RK1 b - - f8f4 c1c8 h6h5 b3g8 h7h6 c8c7
r2k1b1r/p1p2ppp/Bp1p4/1Q1P2q1/8/3P2P1/PP3P1P/5RK1 b - - f8e7 b5c6 a8b8 f1c1 g5c1 c6c1
2R5/6pk/7p/3Np2P/2pnP3/5pP1/5P1K/2r5 b - - d4e2 d5e7 e2g3 h2g3
5k2/5pp1/2bq3p/1p2r3/2p2QP1/2P3PP/1P2B2K/4R3 w - - e2f3 c6f3 e1e5 d6d1 f4f3 d1f3
r4rk1/pp3p2/2n2p1Q/1q3P2/8/8/PP3PPP/3RR1K1 b - - b5f5 e1e3 c6e5 e3h3
6k1/1r4pp/p4p2/1q1p4/3Pb1Q1/PP4Bp/7K/R7 b - - e4g2 g4e6 b7f7 a1c1 b5d7 c1c8 d7c8 e6c8
r4k1r/2R5/p7/1pP1pN1p/4Pp1P/P7/1q3K2/R3Q3 w - - f2f3 h8g8 c7g7 g8g7
r4rk1/pp1qnpbp/2np2pB/2p1p3/2P1P3/2NP2P1/PP1QNPK1/R4R2 b - - a7a6 f1h1 f7f5 h6g7 g8g7 d2h6`.split('\n'),
  mateIn4: `4rk2/p2Q1pbp/3P2p1/5n2/8/2q3P1/P4PBP/1R4K1 b - - c3f6 d7e8 f8e8 g2c6 e8f8 b1b8 f6d8 b8d8
4rk2/pQ1p1p1p/Bp6/2q5/8/3n1P2/P3K1PP/R1R5 w - - e2d3 e8e3 d3d2 c5d4 d2c2 e3c3 c2b1 d4b4
r4r1k/ppbb3n/2nqp2p/3pN2N/2pP4/2P4R/PPBQ1PPP/R5K1 b - - h7g5 d2g5 h6g5 h5f6 h8g7 h3h7 g7f6 e5g4
r4k2/pp1qb3/2pBbpQ1/8/7R/7P/P4PP1/6K1 b - - e7d6 g6f6 f8e8 h4h8 e6g8 h8g8 d6f8 f6f8
8/5pkp/p3pNp1/1p2Bn2/8/2P1bP2/Pn2B1KP/8 b - - g7h6 f6g8 h6g5 f3f4 g5h4 e5f6 g6g5 f6g5
r7/pp5k/2p1b2p/2P2p2/5r2/2P5/PP3P2/4RR1K w - - e1e6 a8g8 e6e7 h7h8 e7e3 f4h4 e3h3 h4h3
7r/pp3pkp/2n5/1B3p1N/4pP2/8/PPP2bPP/2KR4 b - - g7g6 d1d6 f7f6 d6f6 g6h5 b5e2 h5h4 f6h6
3R2R1/pp3p1k/2p2Bn1/5b2/1bP2PP1/1q6/6B1/7K b - - f5g4 g8h8 g6h8 g2e4 g4f5 e4f5 h7h6 d8h8
1k3r2/1p4R1/pqp4p/4r3/4p3/1N4P1/PPP1Q1P1/3R3K w - - d1d7 f8f1 h1h2 b6g1 h2h3 g1h1 h3g4 h6h5
r1b1k1nr/pp1pqpp1/2n4p/8/2B1P3/B4N2/P4PPP/bN1Q1RK1 b kq - e7d8 c4f7 e8f7 d1d5 f7e8 d5h5 g7g6 h5g6
7r/pQp2k2/3pn1p1/5b2/3n4/1P1p2R1/PB3PK1/3R4 w - - b7a7 e6f4 g2f1 h8h1 g3g1 f5h3 f1e1 d4f3
2Bb1rk1/1R1R1ppp/3p4/4p1P1/4q2P/5Q2/r4PK1/8 b - - e4h4 f3f7 f8f7 d7d8 f7f8 c8e6 g8h8 d8f8
5rk1/5ppp/p1p5/3p3r/8/1PqP3P/PBP2P2/1R4RK b - - c3c2 g1g7 g8h8 g7g8 h8g8 b1g1 h5g5 g1g5
2r2rk1/4qppp/pp2p3/1Qnn4/3B4/P3PP2/1P2BP1P/R5RK b - - a6b5 g1g7 g8h8 g7g8 h8g8 a1g1 e7g5 g1g5
r2qr1k1/p4pb1/3p2p1/3P2N1/1pp2PPQ/2P4R/PP4P1/2K4R b - - b4c3 h4h8 g7h8 h3h8 g8g7 h1h7 g7f6 h7f7
7k/1pp1pQ1p/3p1p1B/3P4/r2KP2R/p1P2q2/P1P5/8 w - - c3c4 e7e5 d5e6 c7c5 d4d5 f3d1 h6d2 d1d2
2kr3r/Rp3p2/3p1q2/1PpB3p/3pP3/3P3P/5PP1/5R1K b - - d8d7 a7a8 c8c7 b5b6 c7b6 f1b1 b6c7 b1b7
2r5/2P2k1p/1n3bp1/pp1n1p2/1B6/KP2P3/P3QP1P/2RR4 w - - b4a5 b5b4 a5b4 c8a8 e2a6 a8a6 b4a5 a6a5
6Q1/4qp2/7p/1p1pPp1k/3P4/5PP1/6K1/8 b - - b5b4 g2h3 e7e6 g3g4 f5g4 f3g4 e6g4 g8g4
3kq3/1p4QR/4b1p1/3p1pN1/3n4/pP6/P4PP1/1Kr4R w - - b1c1 e8c6 c1d2 c6c2 d2e3 c2c3 e3f4 d4e2
r2k2nr/1pN5/2bp4/p3p1q1/2B1P1p1/1QPP1pP1/P6P/1R3R1K w - - c7a8 h8h2 h1h2 g5d2 f1f2 d2f2 h2h1 f2g2
4Qb1k/ppR4p/6p1/3pP3/5qPK/8/7P/8 w - - c7f7 f4h2 h4g5 h2h6 g5f6 g6g5 f6f5 h6g6
r4rk1/3n1ppp/p1b1p3/1p2n3/1b1B1P2/1BN3R1/PPP4P/2KR4 b - - e5c4 g3g7 g8h8 g7g8 h8g8 d1g1 c6g2 g1g2
r4rk1/2p2p2/p2p4/1p1bp3/1P1bN3/P2P2RP/6P1/5R1K b - - g8h8 f1f5 d5e4 d3e4 d4e3 f5h5 e3h6 h5h6
8/2Bn1k1Q/8/8/2PP4/6PP/rq3rBK/8 b - - f7e6 d4d5 e6f6 c7d8 f6e5 h7e4 e5d6 e4e7
1k6/2p2p2/Pp3Q2/2r5/2qrp2p/7P/5P2/1R4RK b - - d4d3 b1b6 c7b6 f6b6 b8c8 b6b7 c8d8 g1g8
r2q1rk1/3nbpBp/p2p1n2/1p6/3PP3/1BNp1P1P/PPP5/2KR2R1 b - - f6h5 g7f6 h5g7 g1g7 g8h8 g7g8 h8g8 d1g1
r4rk1/3QRNpp/2p1p3/8/3Pn3/4P3/1P1qBPPP/2R3K1 w - - f7g5 d2c1 e2f1 c1f1 g1f1 f8f2 f1e1 a8a1
3r2k1/p1R1p3/2B4B/4Nb1p/6p1/6P1/PPn2P1P/6K1 w - - c7e7 d8d1 g1g2 c2e1 g2f1 e1f3 f1e2 d1e1
2kr1b1r/1pp2ppp/p4n2/PNq2B2/8/4pP2/5P1P/1R1Q1RK1 b - - c5f5 b5a7 c8b8 a7c6 b8a8 d1d8 f5c8 d8c8
6k1/1pp3p1/1p1pp1r1/6rp/3PPp1n/P1PN1PqP/1PQ2RP1/6RK w - - c2d2 g3h3 g2h3 g5g1 h1h2 g6g2 f2g2 h4f3
5r1k/p6p/3Q2p1/1p2NpR1/8/5P1P/P3q1K1/8 w - - g2g3 f5f4 g3g4 e2g2 g4h4 g2f2 g5g3 f2g3
4r1k1/2R2p1p/5pb1/p2N4/2P2Q2/1P6/P4PPP/2K1q3 w - - c1b2 e8e2 b2a3 e2a2 a3a2 e1b1 a2a3 b1a1
5r1k/R1Q4p/3p4/2p1b3/7q/1pPP4/1P4PP/2B2NK1 w - - c1e3 e5h2 f1h2 h4e1 h2f1 f8f1 g1h2 f1h1
7r/pp3krq/4pQ2/3pPp1p/BP1P2pR/P1P3P1/7P/6K1 b - - f7g8 f6d8 g8f7 d8d7 f7g6 d7e6 g6g5 e6f6
2rr2k1/3q1pp1/1Q2p2p/p7/4BP2/6B1/PP4PP/1K5R w - - e4f3 d7d3 b1a1 d3d1 h1d1 d8d1 f3d1 c8c1
6k1/p4p1p/6p1/3PK3/4P1P1/2Q2P2/7q/8 w - - e5f6 h2d6 f6g5 h7h6 g5h6 d6f4 g4g5 f4h2
3q1r1k/5p1p/p1R1pp1B/3n4/3P4/6Q1/r4PPP/2R3K1 b - - f8g8 c6c8 d8c8 h6g7 g8g7 c1c8 g7g8 c8g8
6k1/Q4ppp/8/4p3/1b2Nn2/1P1r4/PB3P1P/n3K1R1 w - - e4c3 b4c3 b2c3 a1c2 e1f1 d3d1 c3e1 d1e1
3r1rk1/4n1p1/Q6p/1p6/4Rn2/1PP3N1/P5PP/6K1 w - - e4e7 f4e2 e7e2 d8d1 e2e1 d1e1 g3f1 e1f1
8/p4r1k/1p2q1pp/3pB3/3P1P2/3bN2R/P5QK/2r5 b - - d3e4 h3h6 h7h6 g2g5 h6h7 g5h4 h7g8 h4h8
r4r2/p1b1qpk1/1p2pNp1/4P1PP/3P1B1Q/1n6/p3N3/2RK2R1 b - - b3c1 h5g6 f8h8 h4h6 h8h6 g5h6 g7h8 g6g7
r4rk1/3bnp1N/p1n1p1p1/4q3/6PQ/2p4R/PP3P1P/2R3K1 b - - f7f5 h7f6 g8g7 h4h7 g7f6 g4g5 f6g5 h7h4
5rk1/p3Rbpp/4p3/4P3/2BP4/4q3/P5PP/5Q1K b - - e3d4 f1f7 f8f7 e7e8 f7f8 c4e6 g8h8 e8f8
6k1/p4p2/5q2/2PB2pp/4Q3/7K/6PP/8 w - - g2g4 f6f1 e4g2 h5g4 h3g4 f1f4 g4h5 f4h4
8/1p3p2/2b2Pk1/p1q3Pr/8/6Q1/4KR2/R6r b - - h1a1 g3d3 c6e4 d3e4 g6g5 e4g2 g5h6 g2g7
2k2r2/1p6/pp6/3PQ3/1PP2p2/P4Ppb/5qP1/4R1RK w - - e1e2 h3g2 g1g2 f2f1 g2g1 f1h3 e2h2 h3h2
4r2k/1Q4p1/7p/5p1b/3q1P2/1B5P/PP3RP1/6K1 w - - g1f1 e8e1 f1e1 d4e3 e1f1 e3c1 b3d1 c1d1
8/1b1q1ppk/p6p/2R5/2Bp4/P1nP2BP/2PQrPP1/6K1 w - - d2f4 e2e1 g1h2 e1h1 h2h1 d7h3 h1g1 h3g2
8/3Q4/1K3p1k/1p1pp1rp/q4p2/5P1R/7P/8 b - - g5g6 h3h5 h6h5 d7h7 g6h6 h7f5 h5h4 f5g4
4Q1RR/6p1/5pkp/p3p2q/4P3/r6P/bp3PP1/6K1 b - - a2f7 g8g7 g6g7 e8f8 g7g6 h8g8 f7g8 f8g8
2r4k/3nqrpB/3p3p/3Pp3/p4N2/3Q2P1/P4P1P/4R1K1 b - - d7c5 f4g6 h8h7 g6f8 h7g8 d3h7 g8f8 h7h8
r3rn2/ppp2pkp/4p1pR/3q4/3P2N1/4Q1P1/PP2KPP1/7R b - - a8d8 h6h7 f8h7 e3h6 g7g8 g4f6 h7f6 h6h8
1k3r2/ppp3pp/5q2/3Pp3/3n4/1B1PQ3/PPP3PP/RNB3KR w - - b1d2 d4e2 e3e2 f6b6 d3d4 b6d4 e2e3 d4e3
4R1k1/p1p3p1/3r3p/2p5/8/2P2rq1/PPQ3P1/4R1K1 b - - f3f8 e8f8 g8f8 c2f5 d6f6 f5c8 f8f7 c8e8
2rq1r1k/1b2bp1B/p3p3/1p2N3/3p3P/2P1P3/P1Q2P2/2R1K1R1 b - - c8c3 g1g8 f8g8 e5f7 h8g7 c2g6 g7f8 g6g8
2kr2r1/pb3p1p/1p2p3/1P6/2Pp4/P3PN2/4BPPP/BN3RK1 w - - f3d4 g8g2 g1h1 g2g1 h1g1 d8g8 e2g4 g8g4
rn4Q1/7R/4p3/3pq1pk/p7/P2P4/1PP3PP/7K b - - h5g4 h7h4 g4h4 g8h7 h4g4 h7h3 g4f4 h3f3
rn3rk1/pp3pp1/2pb3p/3pN3/3P4/2NQ4/PPP2q1P/2K2RR1 b - - f2h4 g1g7 g8g7 f1f7 f8f7 d3g6 g7h8 e5f7
8/8/P6p/6p1/5n1k/5P2/4q1PK/6Q1 b - - e2a6 g1e1 h4h5 e1e8 f4g6 g2g4 h5h4 e8e1
r1b3k1/ppp3pp/2n5/3p4/1P6/2P1qN2/P5PP/4RQ1K b - - e3c3 e1e8 g8f7 f3e5 f7e8 f1f7 e8d8 f7f8
7k/p3RQp1/1pb4p/5pq1/1P6/P4P2/3r2PP/4R2K w - - e1g1 g5g2 g1g2 d2d1 e7e1 d1e1 g2g1 c6f3
2k5/1bp2pp1/1p2r3/1N5p/1Pp3nP/Q4N2/P4qP1/3R3K b - - e6e2 b5a7 c8b8 a7c6 b7c6 d1d8 b8b7 a3a8
3r4/Q2pR2p/1p1k4/2pq4/p7/8/PPP2P1P/R4K2 w - - e7e1 d5h1 f1e2 d8e8 e2d3 h1d5 d3c3 d5d4
2r1NQ2/5p1k/4p1p1/3pB2p/1p1Pq3/4P1P1/5PKP/8 w - - f2f3 c8c2 g2h3 e4f5 g3g4 f5f3 e5g3 f3g4
2R5/3r2pk/4Np1p/1p2nK2/2p5/r6P/P5P1/8 b - - a3a2 e6f8 h7g8 f8g6 d7d8 c8d8 g8f7 d8f8
4rr2/pb3p1k/1p3P1b/2p3pR/4P3/3B4/P1P1K3/6R1 b - - f8g8 h5h6 h7h6 g1h1 h6g6 e4e5 b7e4 d3e4
1r3rk1/3nb3/p1b1p1PR/q2pP3/2pP4/2n2N2/P1BQ1P2/RN2K3 b Q - f8f3 h6h8 g8h8 d2h6 h8g8 h6h7 g8f8 h7h8
3r2k1/5Pp1/pqp4p/1p2Q3/2p5/6B1/6PP/3rR2K b - - g8f7 e5e6 f7f8 g3d6 d1d6 e1f1 b6f2 f1f2
r5k1/p2QBppp/8/8/2bP2R1/6P1/q4P1P/6K1 b - - c4d5 g4g7 g8h8 g7g8 a8g8 e7f6 g8g7 d7c8
r2qnrk1/pbpn2p1/1p2ppN1/3p2PQ/3P1P2/2P5/PP1N1P1P/R3K2R b KQ - e8d6 g6e7 d8e7 g5g6 f8d8 h5h7 g8f8 h7h8
3rk2r/1q2bppp/p2B4/3Q4/1p6/1N6/PPP3PP/4RR1K b k - b7d5 e1e7 e8f8 e7f7 f8g8 f7f8 d8f8 f1f8
rnb2rk1/ppp1q1p1/1b1n1pN1/6BQ/3P4/8/PPP3PP/RN3RK1 b - - e7e8 h5h8 g8f7 f1f6 g7f6 h8h7 f7e6 g6f4
6k1/2p1rrNn/pp1p1pQp/3PpP2/qPP1P3/4P1R1/6RP/6K1 b - - f7g7 g6g7 e7g7 g3g7 g8f8 g7g8 f8e7 g2g7
r7/ppp2p2/2kb1N2/4p1R1/P3Pp2/2PB4/1P3r2/2K5 b - - f2f3 d3b5 c6b6 f6d5 b6a5 b2b4 d6b4 c3b4
r4rk1/p1p3pp/bp6/3QPpN1/3P4/2P4P/3q2P1/3B2K1 b - - g8h8 g5f7 f8f7 d5a8 a6c8 a8c8 f7f8 c8f8
4R3/6pk/3Q3p/3b4/2p2P2/5P2/r4qPP/4R2K w - - e1g1 f2g2 g1g2 a2a1 e8e1 a1e1 g2g1 d5f3
8/1R6/1p6/p5k1/5pp1/1PBP4/1Pr2P1P/6K1 w - - b7b6 c2c1 c3e1 c1e1 g1g2 f4f3 g2g3 e1g1
r1b5/ppqn1Npk/2n1p3/3p3Q/3P1b2/2P5/PP3PPP/R3K2R b KQ - f4h6 f7g5 h7g8 h5f7 g8h8 f7e8 d7f8 e8f8
6rk/2p2Q2/p1qp3p/1p3p2/3P4/P1P2P1P/5P1K/4R3 b - - c6f3 f7f6 g8g7 f6h6 h8g8 e1e8 g8f7 h6e6
k2r4/pp5q/8/1PN2N2/P4Qp1/2P2bP1/5P1P/4R1K1 w - - f5d4 h7h2 g1h2 d8h8 f4h6 h8h6 h2g1 h6h1
2k4r/pp3Pp1/8/8/2NN1bp1/2P5/PP3P1r/R4RK1 w - - f2f3 h2h1 g1f2 h8h2 f2e1 f4g3 e1d1 h1f1
5r1k/1pp1N1pp/p3R1p1/8/3PR3/P5PK/1Pq4P/8 b - - f8f6 e7g6 h7g6 e6e8 f6f8 e8f8 h8h7 e4h4
8/8/1pQ1kpp1/p7/2PP4/1q4Pp/5K1P/8 b - - e6f5 c6d5 f5g4 d5e4 g4g5 e4f4 g5h5 f4h4
2b2r2/2rp2pk/5p1p/ppqpnP1N/4P2R/6Q1/PP4PP/3R3K b - - f8f7 g3g7 f7g7 h5f6 h7h8 h4h6 g7h7 h6h7
r1b1Qnk1/pp4p1/4p3/3pPrP1/3q1NK1/P7/1P1B2P1/R6R b - - d4d2 h1h8 g8h8 f4g6 h8h7 a1h1 h7g8 g6e7
2k2r1r/ppp1R3/1b1p4/3P4/4Q1q1/2N2NPp/PP3P1K/4R3 b - - g4f3 e4e6 c8b8 e7e8 f8e8 e6e8 h8e8 e1e8
4r1k1/1R3p2/3Q3p/6p1/P3Bp1K/5P2/7P/5q2 w - - h4g4 f1g2 g4f5 g2h3 f5f6 e8e6 d6e6 h3e6
1rk4r/p4p2/2p1p3/2N4q/3Pp1p1/2P1P1Q1/PP3P2/R3RK2 w - - g3d6 h5h1 f1e2 b8b2 e2d1 h1e1 d1e1 h8h1
q3r1k1/6pp/3Q4/p7/3R4/P1r1B1P1/5P1P/4RK2 w - - a3a4 a8h1 f1e2 e8e3 f2e3 h1g2 e2d1 g2c2
4r1k1/5R1p/4nQp1/p1p1p3/q2pP1P1/3P3P/1rP3B1/5RK1 b - - a4c2 f7g7 e6g7 f6f7 g8h8 f7f8 e8f8 f1f8
4r1k1/2r3pp/p1p5/3pN3/3PbPQ1/6R1/P1q4P/4K1R1 b - - e8b8 g4g7 c7g7 g3g7 g8f8 g7f7 f8e8 g1g8
1r5k/7p/4pppP/3p1b2/5Q2/1Nq3P1/R1p2P2/5BK1 b - - c3b3 f4c7 b3b7 c7b7 b8b7 a2a8 b7b8 a8b8
2k1r3/Qppq2p1/5n2/3p4/1b4P1/1PNP4/PK6/2R5 b - - c7c6 a7a8 c8c7 c3b5 c7b6 a8a7 b6b5 a2a4
5k2/pp2rp2/7R/5K2/2Q1PP2/2P5/Pr3q2/8 b - - f2e2 h6h8 f8g7 c4d4 e7e5 d4e5 f7f6 e5f6
7k/p1r2rp1/1p2p1Qp/1P1p1p1R/4qP2/4b2R/P1P3PP/7K b - - e3c5 h5h6 g7h6 h3h6 f7h7 g6e8 h8g7 h6g6
r3B1k1/1b2Q3/4p2p/3p1p2/P2P3n/1P5P/4NPq1/1RR2K2 w - - f1e1 h4f3 e1d1 g2f1 d1c2 f1e2 c2c3 e2d2
2kr3r/pp3Rb1/2p1p1p1/8/2QP2p1/P1P5/1P4qP/1K2R3 b - - h8h2 c4e6 c8b8 e6d6 d8d6 e1e8 d6d8 e8d8
r5k1/1r2pR1p/3p4/6PQ/4b2P/qPN5/P1P5/1K1R4 w - - c3e4 b7b3 c2b3 a3a2 b1c1 a8c8 e4c3 c8c3
7r/n6r/2Pk2p1/1P1N1pp1/3qp3/1Q3P2/P5P1/R4RK1 w - - d5e3 h7h1 g1f2 d4d2 f2g3 h8h3 g2h3 d2h2
2k1r3/1r6/Q2p2pB/2p1p3/2Pq2n1/1P3P2/P5PP/R4RK1 w - - g1h1 g4f2 f1f2 d4a1 h6c1 a1c1 f2f1 c1f1
r2q1rk1/pp3ppp/2np4/2p5/2P1Pn2/P2B1N2/1BP2P1K/R5R1 b - - f4d3 g1g7 g8h8 g7g8 h8g8 a1g1 d8g5 g1g5
8/6Rp/p3rNpk/4pp1b/8/P3R1BP/1P3PK1/2q5 b - - f5f4 g7h7 h6g5 f6e4 g5f5 h7f7 e6f6 f7f6
1r3kr1/ppR5/4pq2/1Q6/3PB2b/2P4b/PP5P/R1B3K1 w - - g1h1 g8g1 h1g1 f6f2 g1h1 f2e1 b5f1 e1f1
4r3/5Qkp/p5pN/8/6P1/6KP/P1P1r3/8 b - - g7h6 g4g5 h6h5 f7f3 h5g5 f3f4 g5h5 f4h4
3r1rk1/ppq2ppp/2n5/1BQ5/1n1PN3/5P2/PP3P1b/R1B1RK2 b - - d8d5 e4f6 g7f6 c5f8 g8f8 c1h6 f8g8 e1e8
1rb2nrk/p3q1pp/1p3p2/2pppP2/P6N/1P1PP1RQ/2P3PP/2B2RK1 b - - e5e4 h4g6 f8g6 h3h7 h8h7 g3h3 g6h4 h3h4
4Q3/r1q1bRpk/2p4p/1pPp4/1P1PpN1P/4PnP1/5K2/2B5 b - - c7d7 f7g7 h7g7 f4h5 g7h7 e8f7 h7h8 f7g7
7k/3Q2bp/5qp1/2pB4/8/8/Pr4PP/4R1K1 w - - e1f1 f6f2 f1f2 b2b1 f2f1 g7d4 g1h1 b1f1
2r3k1/1p2Qpbp/pq4p1/5p2/3P4/1PP5/P5PP/2B1R1K1 b - - c8c3 e7e8 g7f8 e8f8 g8f8 c1h6 f8g8 e1e8
7k/2p2pp1/1p5P/8/r1KP4/4P3/P2q4/RQ5R w - - c4b3 a4b4 b3a3 d2c3 b1b3 b4a4 a3a4 c3a5
2r2r2/1b1n1pk1/p3p1pR/q2nP3/3P1N2/2PB4/P2Q2PP/R5K1 b - - a5c3 f4h5 g7g8 h6h8 g8h8 d2h6 h8g8 h6g7
8/pp3k2/4Rp2/5P1p/3P3K/r1P4P/4R3/7r b - - a3c3 e6e7 f7g8 e7e8 g8g7 e2e7 g7h6 e8h8
4Q3/p2r1pkp/6pq/2p5/5P2/1P1BP2r/P1P5/3R1RK1 w - - e8d7 h3g3 g1f2 h6h2 f2e1 g3e3 d3e2 h2e2
3r1k2/pp4p1/2n2pK1/2p2P2/4R1P1/PPQ2p1B/2P2q2/8 b - - f2h4 c3c5 f8g8 c5d5 g8h8 d5d8 c6d8 e4e8
5rk1/p5b1/2pR2p1/4nbPp/P7/6B1/PrP1BP2/1NK4R w - - c1b2 e5d3 b2a3 g7b2 a3b3 f8b8 b3c4 b8b4
7R/p5k1/2p3r1/1p1p4/3P1P2/3KP3/PP4q1/7R b - - g2g3 h1h7 g7f6 h8f8 f6e6 f4f5 e6d6 f8d8
6k1/2Q4p/p4ppB/3p4/B3q1b1/6P1/P4PKP/8 w - - g2g1 e4e1 g1g2 g4f3 g2h3 e1e6 g3g4 e6g4
rn2k2r/ppp1bpp1/4p1p1/3pN3/3P4/2N1PP2/PPP1Q1P1/R1B2RKq w kq - g1f2 e7h4 g2g3 h4g3 f2g3 h1h4 g3g2 h4h2
1k6/R3b2Q/2n3p1/1pp5/2N2P2/2KP4/PPP3q1/R7 w - - a7e7 b5b4 c3b3 c6d4 b3a4 g2c6 a4a5 c6b5
8/pp3r1k/2p1Q2P/1nPp2p1/1P1Pp3/P7/KB2qr2/1R4R1 w - - g1g5 b5c3 a2a1 e2b2 b1b2 f2f1 b2b1 f1b1
1r6/p3r3/1p3R2/4p1pk/3p4/1P1B4/5PPP/6K1 b - - e7c7 g2g4 h5h4 f6h6 h4g4 h2h3 g4f3 h6f6
1n6/7R/5p1r/4pQpk/6nN/P5Pp/q4P1B/5bK1 b - - f1d3 f5g4 h5g4 f2f3 g4h5 g3g4 h5h4 h7h6
6k1/1pp3pp/p1n1q3/4Pr2/8/1P1QRpP1/PB3P1r/2R3K1 w - - g1h2 f5h5 h2g1 h5h1 g1h1 e6h3 h1g1 h3g2
r2qk2r/p4ppp/b1p2n2/n1b1p1N1/B7/2N4P/PPPP1PP1/R1BQK2R w KQkq - a2a3 c5f2 e1f2 d8d4 f2e1 d4h4 g2g3 h4g3
r5k1/5Npp/4Q3/3p2P1/2pPn3/2n5/6PP/2q1BRK1 w - - g5g6 c3e2 g1h1 e4f2 f1f2 c1e1 f2f1 e1f1
r4rk1/ppp2ppp/3p1n1q/3Pn3/2P5/1PN3P1/PB3PB1/R2Q1RK1 w - - c3e2 f6g4 f1e1 e5f3 g2f3 h6h2 g1f1 h2f2
1k2r3/p1p5/1p3q2/8/3P4/2RQn1pP/PP4P1/4R1K1 w - - e1e3 f6f2 g1h1 f2e1 e3e1 e8e1 d3f1 e1f1
7k/6p1/p1n1p2p/1p2P1rr/7q/P2Q1P1P/1P1N2P1/2R2RK1 w - - c1c6 g5g2 g1g2 h5g5 g2h2 h4g3 h2h1 g3h3
2r3k1/ppqn3p/b3Q1pP/5nN1/8/1P4P1/P4PB1/6K1 b - - g8h8 g5f7 h8g8 f7d8 g8h8 e6e8 d7f8 e8f8
6k1/5p2/RP1pb2p/3r4/3b2p1/6Pn/4B1PP/1R2N1K1 w - - g1h1 h3f2 h1g1 f2e4 g1h1 e4g3 h2g3 d5h5
3r1rk1/pp2qppp/2n5/2p5/8/2BB1P2/PPP2P1P/3R2RK b - - d8d3 g1g7 g8h8 g7g8 h8g8 d1g1 e7g5 g1g5
r3k1r1/pb1p1p1p/3b4/8/Np1Nn1nq/1Pp3P1/P3PPBP/R1BQ1RK1 w q - g3h4 d6h2 g1h1 e4f2 f1f2 g4f2 h1h2 g8g2
4rk2/2bR1p1p/4p2P/p5B1/1pr5/8/PP6/1K4R1 b - - c7f4 g5e7 e8e7 g1g8 f8g8 d7d8 e7e8 d8e8
5r1r/1R2kpbp/B1Qp2p1/3P4/4P3/5P1P/q7/6K1 b - - e7f6 c6d6 f6g5 d6g3 g5h5 g3g4 h5h6 g4h4
rnbq1b1r/pkp3pp/1p2pn2/P7/3NpQ2/2P5/1P1P2PP/R1B1KB1R b KQ - b8a6 f1a6 b7a6 f4f1 a6b7 a5a6 b7b8 d4c6
1k3rr1/pp2R3/2p4p/2P2Q2/3P3q/P1N3PP/1P3P1K/5R2 w - - f5d7 f8f2 h2h1 f2h2 h1h2 h4g3 h2h1 g3g2
r3k2r/pp2ppbp/2n1b1p1/1B6/8/1N2B3/qPPQ1PPP/2KR3R b kq - e6b3 b5c6 b7c6 d2d7 e8f8 d7d8 a8d8 d1d8
7r/1bpNk3/pp2p1Q1/4P1P1/2PP2P1/3B2r1/PP6/6K1 w - - g1f1 h8h1 f1f2 g3g2 f2e3 h1h3 e3f4 g2f2
2r1q1rk/1p2bp1p/p3p1pB/3nP1N1/b2P3Q/7R/2B2PPP/4R1K1 b - - a4c2 h6f8 h7h5 h4h5 g6h5 h3h5 c2h7 h5h7
r2r2k1/1p2bpn1/p1b1p3/7Q/P1RqN3/3B2RP/1P3PP1/6K1 b - - d4b2 h5h7 g8h7 e4f6 h7h8 c4h4 g7h5 h4h5
1R4R1/2pkr3/8/p2P1pK1/2Pr2b1/5pP1/8/8 b - - c7c6 b8b7 d7d6 g8g6 e7e6 g6e6 d6c5 e6c6
1k1r3r/5p1p/5n2/Rq2p1p1/2b1P3/1N6/5PPP/1QR3K1 b - - b5b3 b1b3 c4b3 a5b5 b8a7 c1a1 b3a2 a1a2
2r1r1k1/1p3p1p/p5pR/2q1n1P1/2P1Bp2/PPQ2P2/6K1/7R b - - e5c4 c3h8 g8h8 h6h7 h8g8 h7h8 g8g7 h1h7
8/3k1rp1/p2p1p2/2pP1P2/2P5/P3Q3/2q3PP/1rB1R1K1 b - - c2c4 e3e8 d7c7 e8c6 c7b8 e1e8 b8a7 e8a8
2r2k2/5pp1/8/q2Pp1P1/3b3P/1P3P2/P1B1Q3/1K1R4 w - - d5d6 a5a2 b1a2 c8a8 e2a6 a8a6 a2b1 a6a1
r1bq1rk1/pp4pp/8/2bN1p2/2BRn3/1P2Q3/P1P3PP/1K4NR b - - c5d4 d5e7 g8h8 e7g6 h7g6 e3h3 d8h4 h3h4
1R3r1k/p3Npbp/6p1/2B5/2n5/7P/r4PP1/1R4K1 b - - c4d2 b8f8 g7f8 c5d4 f7f6 d4f6 f8g7 b1b8
2r1kb1r/3n1p2/p1b3pp/q2np3/NpB1N1PP/1P2BP2/P1PQ4/2KR3R b k - d5e3 d2d7 c6d7 e4f6 e8e7 d1d7 e7f6 d7f7`.split('\n')
};
