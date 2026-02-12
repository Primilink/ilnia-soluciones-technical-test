<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api')]
class ApiController extends AbstractController
{
    #[Route('/sum', methods: ['POST'])]
    public function sum(): JsonResponse
    {
        // To make this cleaner I would normally use a Request object and a DTO with validation, but keeping it simple here.
        // Request must contain JSON body with 'a' and 'b' fields
        $data = json_decode(file_get_contents('php://input'), true);

        if ($data === null) {
            return $this->json(['error' => 'Invalid JSON'], 400);
        }

        if (!isset($data['a']) || !isset($data['b'])) {
            return $this->json(['error' => "Both 'a' and 'b' fields are required"], 400);
        }

        if (!is_numeric($data['a']) || !is_numeric($data['b'])) {
            return $this->json(['error' => "'a' and 'b' must be numbers"], 400);
        }

        $sum = $data['a'] + $data['b'];

        return $this->json(['sum' => $sum]);
    }
}
